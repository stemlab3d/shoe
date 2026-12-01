/** Cloudflare Pages Function. Secrets belong in the runtime, never in VITE_* variables. */
export interface InquiryEnv {
  RESEND_API_KEY?: string;
  INQUIRY_TO?: string;
  INQUIRY_FROM?: string;
  TURNSTILE_SECRET_KEY?: string;
  INQUIRY_RATE_LIMITER?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const MAX_BODY_BYTES = 20_000;
const TYPES = new Set(['general', 'product', 'oem', 'odm', 'wholesale', 'manufacturer', 'other']);
const LOCALES = new Set(['en', 'es', 'pt', 'fr', 'ar', 'de', 'ru', 'it']);
const LIMITS = {
  fullName: 120,
  company: 160,
  email: 254,
  country: 100,
  whatsapp: 40,
  type: 20,
  productId: 80,
  manufacturerId: 80,
  quantity: 100,
  message: 6000,
  website: 200,
  turnstileToken: 2048,
  locale: 10,
  sourceUrl: 2048,
} as const;
type Fields = { -readonly [K in keyof typeof LIMITS]: string };

function json(status: number, data: Record<string, unknown>) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function failure(status: number, error: string) {
  return json(status, { ok: false, error });
}
function emailValid(value: string) {
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value);
}

async function readBody(request: Request): Promise<unknown> {
  if (!request.body) throw new Error('invalid');
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new Error('too-large');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
}

function validate(body: unknown, origin: string): { fields?: Fields; errors: string[] } {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { errors: ['request'] };
  const input = body as Record<string, unknown>;
  const fields = {} as Fields;
  const errors: string[] = [];
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = input[key];
    if (value !== undefined && typeof value !== 'string') {
      errors.push(key);
      continue;
    }
    const text = ((value as string | undefined) ?? '').trim();
    fields[key as keyof Fields] = text;
    if (text.length > max || /\u0000/.test(text) || (key !== 'message' && /[\r\n]/.test(text)))
      errors.push(key);
  }
  for (const key of ['fullName', 'country', 'message'] as const) if (!fields[key]) errors.push(key);
  if (!fields.email || !emailValid(fields.email)) errors.push('email');
  if (!TYPES.has(fields.type)) errors.push('type');
  if (!LOCALES.has(fields.locale)) errors.push('locale');
  if (input.consent !== true) errors.push('consent');
  if (fields.sourceUrl) {
    try {
      if (new URL(fields.sourceUrl).origin !== origin) errors.push('sourceUrl');
    } catch {
      errors.push('sourceUrl');
    }
  }
  return { fields, errors: [...new Set(errors)] };
}

/** Fetch injection is used only by isolated tests; production uses the native fetch. */
export async function handleInquiry(
  request: Request,
  env: InquiryEnv,
  fetcher: typeof fetch = fetch,
): Promise<Response> {
  if (request.method !== 'POST') {
    const response = failure(405, 'METHOD_NOT_ALLOWED');
    response.headers.set('Allow', 'POST');
    return response;
  }
  const url = new URL(request.url);
  if (request.headers.get('Origin') !== url.origin) return failure(403, 'FORBIDDEN_ORIGIN');
  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json'))
    return failure(415, 'INVALID_REQUEST');
  const declaredLength = Number(request.headers.get('Content-Length') ?? '0');
  if (declaredLength > MAX_BODY_BYTES) return failure(413, 'PAYLOAD_TOO_LARGE');

  let body: unknown;
  try {
    body = await readBody(request);
  } catch (error) {
    return failure(
      error instanceof Error && error.message === 'too-large' ? 413 : 400,
      'INVALID_REQUEST',
    );
  }
  const { fields, errors } = validate(body, url.origin);
  if (errors.length || !fields)
    return json(400, { ok: false, error: 'INVALID_FIELDS', fields: errors });
  if (fields.website) return failure(400, 'SPAM_DETECTED');

  if (
    !env.RESEND_API_KEY?.trim() ||
    !env.INQUIRY_TO ||
    !emailValid(env.INQUIRY_TO) ||
    !env.INQUIRY_FROM?.trim() ||
    /[\r\n]/.test(env.INQUIRY_FROM) ||
    !env.TURNSTILE_SECRET_KEY?.trim()
  ) {
    return failure(503, 'SERVICE_UNAVAILABLE');
  }
  if (!fields.turnstileToken) return failure(400, 'VERIFICATION_FAILED');

  if (env.INQUIRY_RATE_LIMITER) {
    try {
      const result = await env.INQUIRY_RATE_LIMITER.limit({
        key: request.headers.get('CF-Connecting-IP') ?? 'unknown',
      });
      if (!result.success) {
        const response = failure(429, 'RATE_LIMITED');
        response.headers.set('Retry-After', '60');
        return response;
      }
    } catch {
      return failure(503, 'SERVICE_UNAVAILABLE');
    }
  }

  try {
    const verification = await fetcher(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: fields.turnstileToken }),
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (!verification.ok) return failure(503, 'SERVICE_UNAVAILABLE');
    const result = (await verification.json()) as {
      success?: boolean;
      hostname?: string;
      action?: string;
    };
    if (
      result.success !== true ||
      result.hostname !== url.hostname ||
      result.action !== 'inquiry'
    ) {
      return failure(400, 'VERIFICATION_FAILED');
    }
  } catch {
    return failure(503, 'SERVICE_UNAVAILABLE');
  }

  const inquiryId = `HD-${crypto.randomUUID()}`;
  const text = [
    'Huidong Shoes Global — new inquiry',
    `Inquiry ID: ${inquiryId}`,
    `Submitted: ${new Date().toISOString()}`,
    `Name: ${fields.fullName}`,
    `Company: ${fields.company || 'Not provided'}`,
    `Email: ${fields.email}`,
    `Country/region: ${fields.country}`,
    `WhatsApp: ${fields.whatsapp || 'Not provided'}`,
    `Type: ${fields.type}`,
    `Locale: ${fields.locale}`,
    `Product ID: ${fields.productId || 'Not selected'}`,
    `Manufacturer ID: ${fields.manufacturerId || 'Not selected'}`,
    `Estimated quantity: ${fields.quantity || 'Not provided'}`,
    `Source: ${fields.sourceUrl || url.origin}`,
    'Privacy consent: granted',
    '',
    'Message:',
    fields.message,
    '',
    'Product/manufacturer IDs are buyer-submitted references. Verify against the approved catalogue before forwarding.',
    'Do not share this inquiry with unrelated suppliers without buyer authorization.',
  ].join('\n');
  try {
    const delivery = await fetcher('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': inquiryId,
      },
      body: JSON.stringify({
        from: env.INQUIRY_FROM,
        to: [env.INQUIRY_TO],
        reply_to: fields.email,
        subject: `[Huidong Shoes] ${fields.type} inquiry ${inquiryId}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!delivery.ok) return failure(502, 'DELIVERY_FAILED');
    const result = (await delivery.json()) as { id?: string };
    if (typeof result.id !== 'string' || !result.id) return failure(502, 'DELIVERY_FAILED');
    return json(200, { ok: true, inquiryId });
  } catch {
    return failure(502, 'DELIVERY_FAILED');
  }
}

export const onRequest = (context: { request: Request; env: InquiryEnv }) =>
  handleInquiry(context.request, context.env);

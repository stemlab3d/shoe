import test from 'node:test';
import assert from 'node:assert/strict';
import { handleInquiry, type InquiryEnv } from './inquiry';

const origin = 'https://shoes.example';
const env: InquiryEnv = {
  RESEND_API_KEY: 'test-key',
  INQUIRY_TO: 'operator@example.com',
  INQUIRY_FROM: 'Huidong Shoes <sender@example.com>',
  TURNSTILE_SECRET_KEY: 'test-secret',
};
const valid = {
  fullName: 'Test Buyer',
  company: 'Buyer Co',
  email: 'buyer@example.com',
  country: 'Spain',
  type: 'product',
  locale: 'es',
  productId: 'sample-001',
  manufacturerId: 'sample-maker',
  message: 'Please share catalogue and sample details.',
  consent: true,
  website: '',
  turnstileToken: 'valid-token',
  sourceUrl: `${origin}/es/products/sample-001/`,
  quantity: '100 pairs',
};
function request(changes: Record<string, unknown> = {}, headers: Record<string, string> = {}) {
  return new Request(`${origin}/api/inquiry`, {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify({ ...valid, ...changes }),
  });
}
const unreachable: typeof fetch = async () => {
  throw new Error('Unexpected external call');
};
function mocked(
  options: {
    verification?: Record<string, unknown>;
    mailStatus?: number;
    mailBody?: unknown;
    throwing?: boolean;
  } = {},
) {
  const calls: { url: string; body: Record<string, unknown> }[] = [];
  const fetcher: typeof fetch = async (input, init) => {
    const url = String(input);
    calls.push({ url, body: JSON.parse(String(init?.body)) });
    if (options.throwing) throw new Error('Service unavailable');
    if (url.includes('/siteverify'))
      return Response.json(
        options.verification ?? { success: true, hostname: 'shoes.example', action: 'inquiry' },
      );
    assert.equal(url, 'https://api.resend.com/emails');
    assert.equal(new Headers(init?.headers).get('Authorization'), 'Bearer test-key');
    return Response.json(options.mailBody ?? { id: 'mail-accepted' }, {
      status: options.mailStatus ?? 200,
    });
  };
  return { calls, fetcher };
}

test('rejects non-POST and foreign or missing origins without contacting services', async () => {
  const get = await handleInquiry(new Request(`${origin}/api/inquiry`), env, unreachable);
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('Allow'), 'POST');
  for (const value of ['https://evil.example', 'null', '']) {
    assert.equal(
      (await handleInquiry(request({}, { Origin: value }), env, unreachable)).status,
      403,
    );
  }
});

test('rejects invalid content type and malformed JSON', async () => {
  assert.equal(
    (await handleInquiry(request({}, { 'Content-Type': 'text/plain' }), env, unreachable)).status,
    415,
  );
  const bad = new Request(`${origin}/api/inquiry`, {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: '{',
  });
  assert.equal((await handleInquiry(bad, env, unreachable)).status, 400);
});

test('rejects oversized body without trusting Content-Length', async () => {
  assert.equal(
    (await handleInquiry(request({ message: 'x'.repeat(21_000) }), env, unreachable)).status,
    413,
  );
  assert.equal(
    (await handleInquiry(request({}, { 'Content-Length': '21000' }), env, unreachable)).status,
    413,
  );
});

test('validates required fields, lengths, types, consent, enums and same-origin source', async () => {
  const invalid = [
    { fullName: '' },
    { email: 'not-an-email' },
    { email: 'x@example.com\r\nBcc: other@example.com' },
    { country: '' },
    { message: '' },
    { consent: 'true' },
    { consent: false },
    { fullName: 'x'.repeat(121) },
    { company: { text: 'bad' } },
    { quantity: 12 },
    { type: 'unknown' },
    { locale: 'unknown' },
    { sourceUrl: 'javascript:alert(1)' },
    { sourceUrl: 'https://evil.example/products/' },
    { message: 'x'.repeat(6001) },
  ];
  for (const changes of invalid) {
    const response = await handleInquiry(request(changes), env, unreachable);
    assert.equal(response.status, 400, JSON.stringify(changes).slice(0, 100));
    assert.equal(((await response.json()) as { error: string }).error, 'INVALID_FIELDS');
  }
});

test('honeypot submission is rejected and does not report success', async () => {
  const response = await handleInquiry(
    request({ website: 'https://spam.example' }),
    env,
    unreachable,
  );
  assert.equal(response.status, 400);
  assert.equal(((await response.json()) as { error: string }).error, 'SPAM_DETECTED');
});

test('missing each secret fails closed with 503', async () => {
  for (const key of [
    'RESEND_API_KEY',
    'INQUIRY_TO',
    'INQUIRY_FROM',
    'TURNSTILE_SECRET_KEY',
  ] as const) {
    const response = await handleInquiry(request(), { ...env, [key]: '' }, unreachable);
    assert.equal(response.status, 503, key);
    assert.equal(((await response.json()) as { error: string }).error, 'SERVICE_UNAVAILABLE');
  }
});

test('missing challenge token is rejected', async () => {
  assert.equal(
    (await handleInquiry(request({ turnstileToken: '' }), env, unreachable)).status,
    400,
  );
});

test('checks Turnstile success, hostname and action before delivery', async () => {
  for (const verification of [
    { success: false, hostname: 'shoes.example', action: 'inquiry' },
    { success: true, hostname: 'evil.example', action: 'inquiry' },
    { success: true, hostname: 'shoes.example', action: 'login' },
    { success: true },
  ]) {
    const mock = mocked({ verification });
    const response = await handleInquiry(request(), env, mock.fetcher);
    assert.equal(response.status, 400);
    assert.equal(mock.calls.length, 1);
  }
});

test('challenge provider failures do not send mail', async () => {
  const mock = mocked({ throwing: true });
  assert.equal((await handleInquiry(request(), env, mock.fetcher)).status, 503);
  assert.equal(mock.calls.length, 1);
});

test('optional rate limiter blocks before verification and delivery', async () => {
  const response = await handleInquiry(
    request(),
    {
      ...env,
      INQUIRY_RATE_LIMITER: { limit: async () => ({ success: false }) },
    },
    unreachable,
  );
  assert.equal(response.status, 429);
  assert.equal(response.headers.get('Retry-After'), '60');
});

test('broken configured rate limiter fails closed', async () => {
  const response = await handleInquiry(
    request(),
    {
      ...env,
      INQUIRY_RATE_LIMITER: {
        limit: async () => {
          throw new Error('not available');
        },
      },
    },
    unreachable,
  );
  assert.equal(response.status, 503);
});

test('success requires provider acceptance and includes buyer references in plain text', async () => {
  const mock = mocked();
  const response = await handleInquiry(
    request({ message: '<script>unsafe</script>' }),
    env,
    mock.fetcher,
  );
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  const result = (await response.json()) as { ok: boolean; inquiryId: string };
  assert.equal(result.ok, true);
  assert.match(result.inquiryId, /^HD-[0-9a-f-]{36}$/);
  assert.equal(mock.calls.length, 2);
  const sent = mock.calls[1].body;
  assert.deepEqual(sent.to, ['operator@example.com']);
  assert.equal(sent.reply_to, 'buyer@example.com');
  assert.equal(sent.html, undefined);
  assert.equal(sent.cc, undefined);
  assert.match(String(sent.text), /Product ID: sample-001/);
  assert.match(String(sent.text), /Manufacturer ID: sample-maker/);
  assert.match(String(sent.text), /<script>unsafe<\/script>/);
  assert.match(String(sent.text), new RegExp(result.inquiryId));
});

test('mail rejection or invalid acceptance response is never reported as success', async () => {
  for (const options of [{ mailStatus: 429 }, { mailStatus: 500 }, { mailBody: {} }]) {
    const mock = mocked(options);
    const response = await handleInquiry(request(), env, mock.fetcher);
    assert.equal(response.status, 502);
    assert.equal(((await response.json()) as { error: string }).error, 'DELIVERY_FAILED');
  }
});

test('mail network failure is a delivery error without leaking provider details', async () => {
  let count = 0;
  const fetcher: typeof fetch = async () => {
    count++;
    if (count === 1)
      return Response.json({ success: true, hostname: 'shoes.example', action: 'inquiry' });
    throw new Error('Private API response');
  };
  const response = await handleInquiry(request(), env, fetcher);
  assert.equal(response.status, 502);
  assert.doesNotMatch(await response.text(), /Private API/);
});

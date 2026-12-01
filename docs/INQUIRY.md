# Inquiry endpoint operations

`POST /api/inquiry` is a Cloudflare Pages Function. The static React frontend cannot send mail by itself. Run the built site through `npx wrangler pages dev dist` to exercise Functions; Vite's static development server alone does not provide this endpoint.

## Configuration

Set these as Cloudflare Pages runtime secrets for the relevant production or preview environment:

- `RESEND_API_KEY`: a Resend key with permission to send mail.
- `INQUIRY_TO`: one verified operator email address. Submitted supplier IDs never control recipients.
- `INQUIRY_FROM`: a sender using a domain verified with Resend, for example `Huidong Shoes <inquiries@your-domain.com>`.
- `TURNSTILE_SECRET_KEY`: the private key paired with the frontend's public `VITE_TURNSTILE_SITE_KEY`.

The browser Turnstile widget must use `action: 'inquiry'`. Configure allowed hostnames in Turnstile. The endpoint requires a valid token, matching hostname and action in all environments. It has no development bypass. For local integration testing use the documented Cloudflare test keys and account for their documented test hostname/action behavior; the isolated automated tests mock Siteverify and do not send network requests. A fully realistic local integration test should use a hostname registered for a dedicated development widget.

Copy `.dev.vars.example` to `.dev.vars` for local runtime secrets. Never put any private key in `VITE_*` or commit `.dev.vars`. The public site key is not a secret. Add `.dev.vars` and environment files to `.gitignore`.

## Request and response contract

Send `Content-Type: application/json` and the browser's same-origin `Origin` header. Required fields: `fullName`, `email`, `country`, `message`, `type`, `locale`, and boolean `consent: true`.

Optional string fields: `company`, `whatsapp`, `productId`, `manufacturerId`, `quantity`, `sourceUrl`, and `website` (honeypot, must remain blank). `turnstileToken` is required to proceed to delivery. `sourceUrl`, if provided, must be an absolute URL on the same origin.

`type`: `general`, `product`, `oem`, `odm`, `wholesale`, `manufacturer`, or `other`. `locale`: `en`, `es`, `pt`, `fr`, `ar`, `de`, `ru`, or `it`.

Success: HTTP 200, `{ "ok": true, "inquiryId": "HD-..." }`. This means the mail provider accepted the message and returned an ID; it does not guarantee inbox delivery. The frontend should display the ID and dispatch a non-PII success event only after this response.

Failures return `{ "ok": false, "error": "CODE" }`; field errors also return a `fields` array. Error codes include `INVALID_REQUEST`, `INVALID_FIELDS`, `FORBIDDEN_ORIGIN`, `SPAM_DETECTED`, `VERIFICATION_FAILED`, `RATE_LIMITED`, `SERVICE_UNAVAILABLE`, `DELIVERY_FAILED`, `PAYLOAD_TOO_LARGE` and `METHOD_NOT_ALLOWED`.

Missing runtime credentials return 503; no simulated success is offered. The frontend must preserve entered data on failure, allow a fresh challenge, and reset Turnstile after each attempt because tokens expire and are single-use. A network timeout after provider acceptance can have an unknown delivery outcome; do not automatically retry mail sending. The provider idempotency key protects duplicate provider submissions within one request, not a new browser submission. Persistent cross-submission deduplication is not implemented in this mail-only first release.

## Abuse controls and data handling

Implemented controls: same-origin check, POST-only JSON, bounded 20 KB streamed body, per-field limits, strict string types and consent, email validation, honeypot, server-side Turnstile hostname/action verification, plain-text email, trusted operator recipient, server-only secrets, and no personal-data logging. Supplier references in the notification are expressly unverified user input; the operator checks the approved catalogue before routing. Buyer contact is used only as `reply_to`, never an arbitrary `to` or `cc` destination.

**Before public launch configure an actual edge rate-limiting rule** for `POST /api/inquiry`, initially around 5 requests per minute per client with a temporary block, adjusted for legitimate traffic and the available Cloudflare plan. Honeypot and Turnstile do not replace rate limits. The handler optionally accepts an `INQUIRY_RATE_LIMITER` binding with `limit({ key })`; no such binding is assumed by the provided Pages configuration. If the current Pages plan cannot enforce a suitable WAF rule, deploy the endpoint to a Worker with a supported rate-limiter binding before public launch. Verify spoofed headers cannot bypass the deployed edge identity.

This release stores no inquiry database and performs no automatic forwarding or buyer confirmation email. Operators process notifications in their mailbox. Set documented mailbox retention and deletion procedures, restrict mailbox access, and include Resend/Cloudflare processing in the published privacy notice. Monitor provider delivery/bounce events and alert on failed submissions without copying personal fields into analytics. Test the configured sender, receipt, failed delivery and spam folder with authorized test data before launch.

## Verification

Run `npx tsx --test functions/api/inquiry.test.ts`. Tests inject mock fetch responses; they never contact Turnstile or Resend. Real recipient delivery and public edge rate limits require deployment configuration and separate authorized smoke checks.

Official references consulted:

- https://developers.cloudflare.com/pages/functions/
- https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- https://resend.com/docs/api-reference/emails/send-email

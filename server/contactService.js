import crypto from 'node:crypto';
import { contactEmail } from './emailTemplate.js';
import { checkRateLimit, findSpam, validateContactPayload } from './validateContact.js';

/**
 * The whole contact flow, shared by Express and the Vercel function. It returns
 * { status, body, headers? } and only reports success once a delivery service
 * has accepted the message.
 */

const DEFAULT_TO = 'mhdshafin.professional@gmail.com';
const DEFAULT_FROM = 'SHAFIN.PK Portfolio <onboarding@resend.dev>';
const TIMEOUT_MS = 8000;

export const isDeliveryConfigured = () => Boolean(process.env.RESEND_API_KEY || process.env.CONTACT_WEBHOOK_URL);

const fail = (status, error, extra = {}) => ({ status, body: { success: false, error, ...extra } });

/** Blocks other websites from posting to this form through a visitor's browser. */
function isForeignOrigin({ origin, host }) {
  if (!origin) return false;
  try {
    const from = new URL(origin).hostname;
    const to = new URL(`http://${host}`).hostname;
    // In development Vite forwards to localhost, whatever address the page used.
    return from !== to && to !== 'localhost';
  } catch {
    return true;
  }
}

const post = (url, headers, payload) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

async function deliver(message, idempotencyKey) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, CONTACT_WEBHOOK_URL } = process.env;

  if (RESEND_API_KEY) {
    const res = await post(
      'https://api.resend.com/emails',
      // Resend sends once per key, so a retry after a lost reply can't send twice.
      { Authorization: `Bearer ${RESEND_API_KEY}`, 'Idempotency-Key': idempotencyKey },
      {
        from: CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to: [CONTACT_TO_EMAIL || DEFAULT_TO],
        reply_to: message.email,
        subject: `[Portfolio] ${message.subject}`,
        ...contactEmail(message),
      }
    );
    const reply = await res.json().catch(() => ({}));
    if (res.ok && reply.id) return true;
    // The reason goes to the server log only, without anything the visitor wrote.
    console.error(`Contact email rejected by Resend: ${res.status} ${reply.name || 'unknown_error'}`);
    return false;
  }

  const res = await post(CONTACT_WEBHOOK_URL, {}, { ...message, timestamp: new Date().toISOString() });
  if (!res.ok) console.error(`Contact webhook rejected the message: ${res.status}`);
  return res.ok;
}

/** `onAccepted` runs once a message passes every check, before it is sent. */
export async function handleContact({ body, ip, origin, host, contentType = '', onAccepted }) {
  if (isForeignOrigin({ origin, host })) return fail(403, 'This form can only be used from the portfolio website.');
  if (!contentType.includes('application/json')) return fail(415, 'Send the form as JSON.');

  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return {
      ...fail(429, 'Too many messages in a short time. Please wait a few minutes, or use Email Me.'),
      headers: { 'Retry-After': String(rate.retryAfter) },
    };
  }

  const checked = validateContactPayload(body);
  if (!checked.valid) return fail(400, checked.error, { field: checked.field });

  const spam = findSpam(body, checked.data.message);
  if (spam) return fail(400, spam);

  if (!isDeliveryConfigured()) {
    console.error('Contact form: set RESEND_API_KEY to turn on email delivery.');
    return fail(503, 'The contact form is not available right now. Please use Email Me instead.');
  }

  // The same draft always gets the same key and reference, however often it is retried.
  const draft = typeof body.submissionId === 'string' && body.submissionId ? body.submissionId.slice(0, 64) : crypto.randomUUID();
  const key = crypto.createHash('sha256').update(JSON.stringify([draft, checked.data])).digest('hex');
  const message = { ...checked.data, referenceId: `MSG-${key.slice(0, 8).toUpperCase()}` };

  onAccepted?.(message);

  try {
    if (await deliver(message, key)) {
      return { status: 201, body: { success: true, referenceId: message.referenceId } };
    }
  } catch (error) {
    console.error(`Contact email failed: ${error.name}`);
  }
  return fail(502, 'Your message could not be sent. Please try again, or use Email Me.');
}

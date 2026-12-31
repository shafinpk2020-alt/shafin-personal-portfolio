/**
 * Shared validation, spam checks and rate limiting for both Express (local)
 * and Vercel Serverless Functions (production).
 */

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const rateBuckets = new Map();

/**
 * Five attempts per address every ten minutes. Counts live in memory, so on
 * Vercel they apply per running instance: enough to blunt casual abuse.
 */
export function checkRateLimit(ip = 'unknown', now = Date.now()) {
  // Forget expired addresses, so the map can't grow without end.
  if (rateBuckets.size > 500) {
    for (const [key, entry] of rateBuckets) {
      if (now - entry.start > RATE_WINDOW_MS) rateBuckets.delete(key);
    }
  }
  const entry = rateBuckets.get(ip);
  if (!entry || now - entry.start > RATE_WINDOW_MS) {
    rateBuckets.set(ip, { start: now, count: 1 });
    return { allowed: true };
  }
  if (entry.count >= RATE_MAX) {
    return { allowed: false, retryAfter: Math.ceil((entry.start + RATE_WINDOW_MS - now) / 1000) };
  }
  entry.count += 1;
  return { allowed: true };
}

/* People take longer than this to fill in four fields; scripts don't. */
const MIN_FILL_MS = 2500;
const MAX_LINKS = 5;

/** Returns a message when a submission looks automated, otherwise null. */
export function findSpam(body, message) {
  const { website, elapsedMs } = body;
  // `website` is hidden from people, so only a script fills it in.
  if (website) return 'This message looked automated, so it was not sent. Please use Email Me instead.';
  if (!Number.isFinite(elapsedMs) || elapsedMs < MIN_FILL_MS) {
    return 'That was very quick. Please wait a few seconds and send it again.';
  }
  if ((message.match(/https?:\/\/|www\./gi) || []).length > MAX_LINKS) {
    return `Please keep the message to ${MAX_LINKS} links or fewer.`;
  }
  return null;
}

const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;

const text = (value) => (typeof value === 'string' ? value.trim() : '');
/* One line only: these end up in email headers. */
// eslint-disable-next-line no-control-regex
const oneLine = (value) => text(value).replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ');
// eslint-disable-next-line no-control-regex
const multiLine = (value) => text(value).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '');

export function validateContactPayload(body) {
  const source = body && typeof body === 'object' ? body : {};
  const data = {
    fullName: oneLine(source.fullName),
    email: oneLine(source.email),
    subject: oneLine(source.subject),
    message: multiLine(source.message),
  };
  const fail = (field, error) => ({ valid: false, field, error });

  if (data.fullName.length < 2 || data.fullName.length > 120) {
    return fail('fullName', 'Full Name must be between 2 and 120 characters.');
  }
  if (data.email.length > 160 || data.email.includes('..') || !EMAIL.test(data.email)) {
    return fail('email', 'Please provide a valid email address.');
  }
  if (data.subject.length < 3 || data.subject.length > 180) {
    return fail('subject', 'Subject must be between 3 and 180 characters.');
  }
  if (data.message.length < 10 || data.message.length > 4000) {
    return fail('message', 'Message must be between 10 and 4000 characters.');
  }
  return { valid: true, data };
}

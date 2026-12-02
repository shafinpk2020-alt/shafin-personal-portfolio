/**
 * Shared validation and rate-limiting helpers for both Express (local)
 * and Vercel Serverless Functions (production).
 */

const rateWindowMs = 10 * 60 * 1000;
const rateBuckets = new Map();

export function checkRateLimit(ip = 'unknown') {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now - entry.start > rateWindowMs) {
    rateBuckets.set(ip, { start: now, count: 1 });
    return true;
  }
  if (entry.count >= 10) return false;
  entry.count += 1;
  return true;
}

export function validateContactPayload(body) {
  const { fullName, email, subject, message } = body || {};

  const cleanName = typeof fullName === 'string' ? fullName.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (cleanName.length < 2 || cleanName.length > 120) {
    return { valid: false, error: 'Full Name must be between 2 and 120 characters.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail) || cleanEmail.length > 160) {
    return { valid: false, error: 'Please provide a valid email address.' };
  }

  if (cleanSubject.length < 3 || cleanSubject.length > 180) {
    return { valid: false, error: 'Subject must be between 3 and 180 characters.' };
  }

  if (cleanMessage.length < 10 || cleanMessage.length > 4000) {
    return { valid: false, error: 'Message must be between 10 and 4000 characters.' };
  }

  return {
    valid: true,
    data: {
      fullName: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    },
  };
}

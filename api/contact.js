import { handleContact } from '../server/contactService.js';

export default async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method not allowed.' });
  }

  // Vercel parses JSON when this getter is read, and throws if it is malformed.
  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ success: false, error: 'Invalid JSON request body.' });
  }

  // Vercel sets these headers itself, so a visitor can't forge them.
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const result = await handleContact({
    body,
    ip: req.headers['x-real-ip'] || forwarded || 'unknown',
    origin: req.headers.origin,
    host: req.headers['x-forwarded-host'] || req.headers.host,
    contentType: req.headers['content-type'],
  });

  Object.entries(result.headers || {}).forEach(([name, value]) => res.setHeader(name, value));
  return res.status(result.status).json(result.body);
}

import crypto from 'node:crypto';
import { checkRateLimit, validateContactPayload } from '../server/validateContact.js';

export default async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method not allowed.' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip = typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : 'unknown';
  if (!checkRateLimit(ip)) {
    return res.status(429).json({
      success: false,
      error: 'Too many submissions. Please wait a few minutes or email directly.',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ success: false, error: 'Invalid JSON request body.' });
    }
  }

  const validation = validateContactPayload(body);
  if (!validation.valid) {
    return res.status(400).json({
      success: false,
      error: validation.error,
    });
  }

  const { fullName, email, subject, message } = validation.data;
  const referenceId = `MSG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  const timestamp = new Date().toISOString();

  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL || 'mhdshafin.professional@gmail.com';
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  try {
    if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: contactFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[Portfolio ${referenceId}] ${subject}`,
          text: `Reference: ${referenceId}\nFrom: ${fullName} <${email}>\nTimestamp: ${timestamp}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return res.status(502).json({
          success: false,
          error: 'Email delivery service could not send this message. Please use Email Me directly.',
        });
      }

      return res.status(201).json({ success: true, referenceId, timestamp });
    }

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ referenceId, fullName, email, subject, message, timestamp }),
      });

      if (!hookRes.ok) {
        return res.status(502).json({
          success: false,
          error: 'Submission endpoint rejected the request. Please use Email Me directly.',
        });
      }

      return res.status(201).json({ success: true, referenceId, timestamp });
    }

    // Never return a false success if no persistent delivery backend is configured on Vercel.
    return res.status(503).json({
      success: false,
      error:
        'Contact form backend delivery is not configured on this deployment yet. Please use the Email Me button directly.',
    });
  } catch {
    return res.status(502).json({
      success: false,
      error: 'Unable to deliver your message right now. Please use Email Me directly.',
    });
  }
}

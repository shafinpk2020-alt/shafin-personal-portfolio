const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHtml = (value) => value.replace(/[&<>"']/g, (c) => ESCAPES[c]);

const FONT = "font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const row = (label, html) => `
            <tr>
              <td style="${FONT};padding:10px 0;width:84px;vertical-align:top;font-size:13px;color:#5a716a">${label}</td>
              <td style="${FONT};padding:10px 0;font-size:15px;color:#0d1a17;word-break:break-word">${html}</td>
            </tr>`;

/** Builds the notification email. Everything a visitor typed is escaped. */
export function contactEmail({ fullName, email, subject, message, referenceId }) {
  const safe = {
    name: escapeHtml(fullName),
    email: escapeHtml(email),
    subject: escapeHtml(subject),
    message: escapeHtml(message).replace(/\n/g, '<br>'),
  };
  const mailto = `mailto:${encodeURIComponent(email).replace('%40', '@')}`;
  const reply = escapeHtml(`${mailto}?subject=${encodeURIComponent(`Re: ${subject}`)}`);
  const preview = escapeHtml(message.replace(/\s+/g, ' ').slice(0, 110));

  // Tables and inline styles, because that is what email apps support.
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safe.subject}</title>
</head>
<body style="margin:0;padding:0;background:#e9f1ee">
<div style="display:none;max-height:0;overflow:hidden">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9f1ee">
  <tr>
    <td align="center" style="padding:28px 12px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden">
        <tr>
          <td bgcolor="#060b11" style="padding:24px 28px;background:#060b11">
            <span style="${FONT};font-size:20px;font-weight:800;letter-spacing:.5px;color:#ffffff">SHAFIN<span style="color:#34d399">.PK</span></span>
            <div style="${FONT};padding-top:4px;font-size:14px;color:#adc0ba">New message from your portfolio</div>
          </td>
        </tr>
        <tr>
          <td style="padding:18px 28px 6px">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${row('Name', `<strong>${safe.name}</strong>`)}${row('Email', `<a href="${escapeHtml(mailto)}" style="color:#047857">${safe.email}</a>`)}${row('Subject', `<strong>${safe.subject}</strong>`)}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:6px 28px 24px">
            <div style="${FONT};padding:18px 20px;border-radius:10px;background:#f4f8f6;font-size:15px;line-height:1.65;color:#0d1a17;word-break:break-word">${safe.message}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:0 28px 28px">
            <a href="${reply}" style="${FONT};display:inline-block;padding:13px 26px;border-radius:9px;background:#047857;font-size:15px;font-weight:700;color:#ffffff;text-decoration:none">Reply to ${safe.name}</a>
          </td>
        </tr>
        <tr>
          <td style="${FONT};padding:16px 28px;border-top:1px solid #dfe9e5;font-size:12px;color:#5a716a">
            Sent through the contact form on your portfolio. Replying to this email also goes to the sender. Reference ${referenceId}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  const plain = `New message from your portfolio

Name: ${fullName}
Email: ${email}
Subject: ${subject}

${message}

--
Reply to this email to answer the sender. Reference ${referenceId}`;

  return { html, text: plain };
}

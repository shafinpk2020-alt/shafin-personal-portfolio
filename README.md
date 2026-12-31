# MOHAMMED SHAFIN PK — Cyber-Tech Fusion Portfolio

Personal portfolio website for **Mohammed Shafin PK** (*BCA Student, Expected Graduation: April 2027*), combining **Full Stack Web Development** and **Cybersecurity** into a unified, responsive web application.

## Tech Stack

- **Frontend**: React 19, Vite 6, Lucide Icons, Custom Cyber-Tech CSS Design System (Dark & Light Themes)
- **Local Backend**: Node.js, Express.js, built-in `node:sqlite` for contact inquiry persistence (`server/index.js`)
- **Vercel Serverless API**: `api/health.js` and `api/contact.js` configured via `vercel.json`
- **Resume Asset**: Downloadable & in-browser previewable PDF (`public/Mohammed_Shafin_PK_Resume.pdf`)

## Local Setup & Commands

```powershell
# Install dependencies
npm install

# Run in development mode (Vite on :5173 + Express API on :3001)
npm run dev

# Build for production and start server on :3001
npm run build
npm start
```

## Vercel Deployment Settings

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node.js Version**: `24.x` (configured via `package.json` `engines.node`)
- **Git Repository Requirement**: Ensure the connected GitHub repository uses standard **SHA-1** (`object-format=sha1`) rather than SHA-256 so Vercel's Git cloner can clone it, and grant the **Vercel GitHub App** access to the repository.
- **Contact form email**: see below. Without `RESEND_API_KEY`, the form shows an error with other ways to get in touch, never a false confirmation.

## Contact form email

The form posts to `/api/contact`, which validates the message and sends it through [Resend](https://resend.com). The same code (`server/contactService.js`) runs on Vercel and in the local Express server.

1. Create a Resend account with the address that should receive the messages. The default sender, `onboarding@resend.dev`, only delivers to the account owner's address. To send anywhere else, verify a domain in Resend and set `CONTACT_FROM_EMAIL`.
2. Create an API key with **Sending access**.
3. Local: copy `.env.example` to `.env` and fill in `RESEND_API_KEY`. Vercel: add the same names under Project > Settings > Environment Variables, then redeploy.

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Yes | Resend key. Server only: never prefix it with `VITE_`. |
| `CONTACT_TO_EMAIL` | No | Recipient. Defaults to the address below. |
| `CONTACT_FROM_EMAIL` | No | Sender. Defaults to `onboarding@resend.dev`. |
| `CONTACT_WEBHOOK_URL` | No | Used instead of Resend when there is no Resend key. |

Run the tests with `npm test`. They never send real email.

## Contact

- **Email**: `mhdshafin.professional@gmail.com`
- **GitHub**: [github.com/shafinpk2020-alt](https://github.com/shafinpk2020-alt)
- **LinkedIn**: [linkedin.com/in/mohammed-shafin-pk-206096371](https://linkedin.com/in/mohammed-shafin-pk-206096371)

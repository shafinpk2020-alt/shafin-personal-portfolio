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
- **Optional Contact Form Env Vars on Vercel**:
  - `RESEND_API_KEY` (and optional `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL`) to deliver contact form submissions via Resend, **or**
  - `CONTACT_WEBHOOK_URL` to forward validated JSON inquiries to a webhook endpoint.
  - Without either env var configured on Vercel, `/api/contact` returns HTTP `503` and guides visitors to use the direct `Email Me` (`mailto:`) action instead of showing a false confirmation.

## Contact

- **Email**: `mhdshafin.professional@gmail.com`
- **GitHub**: [github.com/shafinpk2020-alt](https://github.com/shafinpk2020-alt)
- **LinkedIn**: [linkedin.com/in/mohammed-shafin-pk-206096371](https://linkedin.com/in/mohammed-shafin-pk-206096371)

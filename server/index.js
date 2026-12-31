import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { handleContact } from './contactService.js';

// Local settings such as RESEND_API_KEY. On a host they come from its dashboard.
if (fs.existsSync('.env')) process.loadEnvFile('.env');

const app = express();
const PORT = Number(process.env.PORT) || 3001;
const ROOT_DIR = path.resolve('.');
const DATA_DIR = path.join(ROOT_DIR, 'server', 'data');
const DB_PATH = path.join(DATA_DIR, 'portfolio.db');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec(`
  CREATE TABLE IF NOT EXISTS contact_messages (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

const insertStmt = db.prepare(`
  INSERT OR IGNORE INTO contact_messages (id, full_name, email, subject, message, created_at)
  VALUES (?, ?, ?, ?, ?, ?)
`);

// Security-conscious middleware
app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'shafin-portfolio-api' });
});

app.post('/api/contact', async (req, res) => {
  const result = await handleContact({
    body: req.body,
    ip: req.ip,
    origin: req.get('origin'),
    host: req.get('host'),
    contentType: req.get('content-type'),
    // Keep a local copy too. A database problem must not stop the email.
    onAccepted: ({ referenceId, fullName, email, subject, message }) => {
      try {
        insertStmt.run(referenceId, fullName, email, subject, message, new Date().toISOString());
      } catch (error) {
        console.error(`Could not save a local copy of the message: ${error.message}`);
      }
    },
  });
  res.set(result.headers || {}).status(result.status).json(result.body);
});

// Serve built frontend if dist/ exists
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

// Malformed or oversized requests get JSON, never a stack trace.
app.use((err, _req, res, _next) => {
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  res.status(status).json({ success: false, error: status === 500 ? 'Something went wrong.' : 'Invalid request.' });
});

app.listen(PORT, () => {
  console.log(`Portfolio server listening on http://localhost:${PORT}`);
});

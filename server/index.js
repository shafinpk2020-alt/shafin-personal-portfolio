import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { checkRateLimit, validateContactPayload } from './validateContact.js';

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
  INSERT INTO contact_messages (id, full_name, email, subject, message, created_at)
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

app.post('/api/contact', (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(ip)) {
    return res.status(429).json({
      success: false,
      error: 'Too many submissions. Please wait a few minutes or email directly.',
    });
  }

  const validation = validateContactPayload(req.body);
  if (!validation.valid) {
    return res.status(400).json({
      success: false,
      error: validation.error,
    });
  }

  const { fullName, email, subject, message } = validation.data;

  try {
    const referenceId = `MSG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const createdAt = new Date().toISOString();
    insertStmt.run(referenceId, fullName, email, subject, message, createdAt);

    return res.status(201).json({
      success: true,
      referenceId,
      timestamp: createdAt,
    });
  } catch {
    return res.status(500).json({
      success: false,
      error: 'Could not save inquiry right now. Please try Email Me directly.',
    });
  }
});

// Serve built frontend if dist/ exists
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Portfolio server listening on http://localhost:${PORT}`);
});

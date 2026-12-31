import { C, FONT_DISPLAY, FONT_MONO } from './kit';

/** Painters for every in-scene display. Each is (g, w, h, t). */

const bg = (g, w, h, a = '#0b1216', b = '#16242d') => {
  const k = g.createLinearGradient(0, 0, w, h);
  k.addColorStop(0, a);
  k.addColorStop(1, b);
  g.fillStyle = k;
  g.fillRect(0, 0, w, h);
};

const rr = (g, x, y, w, h, r, fill, stroke) => {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  if (fill) {
    g.fillStyle = fill;
    g.fill();
  }
  if (stroke) {
    g.strokeStyle = stroke;
    g.lineWidth = 1.5;
    g.stroke();
  }
};

export const text = (g, s, x, y, size, color, { mono, weight = 600, align = 'left', max } = {}) => {
  g.font = `${weight} ${size}px ${mono ? FONT_MONO : FONT_DISPLAY}`;
  g.fillStyle = color;
  g.textAlign = align;
  g.textBaseline = 'alphabetic';
  if (max) g.fillText(s, x, y, max);
  else g.fillText(s, x, y);
};

const chromeBar = (g, w, title) => {
  g.fillStyle = '#18252d';
  g.fillRect(0, 0, w, 44);
  ['#ff6b78', '#ffc24d', '#35cf94'].forEach((c, i) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(26 + i * 22, 22, 6, 0, 7);
    g.fill();
  });
  text(g, title, w / 2, 28, 16, '#aec7be', { mono: true, weight: 500, align: 'center' });
};

const radar = (g, cx, cy, r, t) => {
  g.save();
  g.translate(cx, cy);
  g.strokeStyle = 'rgba(34,211,238,.4)';
  g.lineWidth = 1.5;
  [0.34, 0.67, 1].forEach((k) => {
    g.beginPath();
    g.arc(0, 0, r * k, 0, 7);
    g.stroke();
  });
  g.beginPath();
  g.moveTo(-r, 0);
  g.lineTo(r, 0);
  g.moveTo(0, -r);
  g.lineTo(0, r);
  g.stroke();
  const a = t * 1.5;
  const s = g.createConicGradient(a, 0, 0);
  s.addColorStop(0, 'rgba(34,211,238,0)');
  s.addColorStop(0.75, 'rgba(34,211,238,0)');
  s.addColorStop(1, 'rgba(34,211,238,.65)');
  g.fillStyle = s;
  g.beginPath();
  g.arc(0, 0, r, 0, 7);
  g.fill();
  [
    [0.5, 0.8, C.cyan],
    [0.75, 2.6, C.green],
    [0.4, 4.1, C.cyan],
    [0.82, 5.2, C.red],
  ].forEach(([d, ang, c]) => {
    const age = ((((a - ang) % 6.283) + 6.283) % 6.283) / 6.283;
    g.globalAlpha = 1 - age * 0.85;
    g.fillStyle = c;
    g.beginPath();
    g.arc(Math.cos(ang) * r * d, Math.sin(ang) * r * d, r * 0.055, 0, 7);
    g.fill();
  });
  g.restore();
};

const W = '#eff8f5';
const CODE = [
  [['import ', C.emerald], ['express ', W], ['from ', C.emerald], ["'express';", C.green]],
  [['import ', C.emerald], ['{ logEvent } ', W], ['from ', C.emerald], ["'./db.js';", C.green]],
  [],
  [['const ', C.emerald], ['app = ', W], ['express', C.cyan], ['();', W]],
  [['app.', W], ['use', C.cyan], ['(securityHeaders);', W]],
  [['app.', W], ['use', C.cyan], ['(rateLimit);', W]],
  [],
  [['app.', W], ['post', C.cyan], ['(', W], ["'/login'", C.green], [', (req, res) => {', W]],
  [['  const ', C.emerald], ['ok = ', W], ['verify', C.cyan], ['(req.body);', W]],
  [['  logEvent', C.cyan], ['(req.ip, ok);', W]],
  [['  if ', C.emerald], ['(!ok) ', W], ['flagAttempt', C.cyan], ['(req.ip);', W]],
  [['  res.', W], ['json', C.cyan], ['({ ok });', W]],
  [['});', W]],
];
const CODE_LEN = CODE.reduce((n, l) => n + l.reduce((a, [s]) => a + s.length, 1), 0);

const typeCode = (g, x, y, size, lh, t) => {
  let left = Math.min(CODE_LEN, (t % 30) * 22);
  let cx = x;
  let cy = y;
  g.font = `500 ${size}px ${FONT_MONO}`;
  g.textAlign = 'left';
  CODE.forEach((line, i) => {
    if (left <= 0) return;
    const ly = y + i * lh;
    g.fillStyle = '#2c5c4c';
    g.fillText(String(i + 1).padStart(2), x, ly);
    let lx = x + size * 2;
    left -= 1;
    line.forEach(([s, c]) => {
      if (left <= 0) return;
      const part = s.slice(0, left);
      left -= s.length;
      g.fillStyle = c;
      g.fillText(part, lx, ly);
      lx += g.measureText(part).width;
    });
    cx = lx;
    cy = ly;
  });
  if (t % 1 < 0.55) {
    g.fillStyle = C.cyan;
    g.fillRect(cx + 3, cy - size * 0.85, size * 0.55, size * 1.1);
  }
};

export function heroScreen(g, w, h, t) {
  bg(g, w, h);
  chromeBar(g, w, 'bluewatch / server.js');
  typeCode(g, 30, 92, 21, 38, t + 10);
  rr(g, w - 356, 66, 330, h - 92, 14, 'rgba(18,29,35,.95)', 'rgba(34,211,238,.3)');
  text(g, 'Login monitor', w - 334, 102, 22, W, { weight: 700 });
  radar(g, w - 191, 232, 104, t);
  for (let i = 0; i < 26; i += 1) {
    const v = 22 + 100 * Math.abs(Math.sin(i * 0.7 + t * 0.9) * Math.cos(i * 0.31 + t * 0.4));
    g.fillStyle = i % 9 === 4 ? C.emerald : C.cyan;
    g.globalAlpha = 0.85;
    g.fillRect(w - 334 + i * 11.3, h - 50 - v, 7, v);
  }
  g.globalAlpha = 1;
}

export function editorPanel(g, w, h, t) {
  bg(g, w, h, '#0f1a20', '#182933');
  chromeBar(g, w, 'routes/auth.js');
  typeCode(g, 26, 84, 19, 30, t + 5);
}

export function terminalPanel(g, w, h, t) {
  bg(g, w, h, '#0a1216', '#122028');
  chromeBar(g, w, 'kali: ~/lab');
  const lines = [
    ['$ nmap -sV 192.168.56.0/24', C.cyan],
    ['PORT     STATE  SERVICE', '#a2bdb3'],
    ['22/tcp   open   ssh', W],
    ['80/tcp   open   http', W],
    ['3306/tcp open   mysql', W],
    ['$ tail -f auth.log', C.cyan],
    ['login ok      user-07', C.green],
    ['login failed  user-03', C.red],
    ['login ok      user-12', C.green],
  ];
  const n = Math.min(lines.length, Math.floor((t * 1.6) % 16) + 1);
  lines.slice(0, n).forEach(([s, c], i) => {
    text(g, s, 26, 88 + i * 31, 20, c, { mono: true, weight: 500 });
  });
}

export function trafficPanel(g, w, h, t) {
  bg(g, w, h, '#0e181e', '#172832');
  text(g, 'Network traffic', 26, 48, 26, W, { weight: 700 });
  [
    [C.cyan, 0, 0.9],
    [C.green, 2, 0.55],
  ].forEach(([c, ph, amp]) => {
    g.beginPath();
    for (let i = 0; i <= 60; i += 1) {
      const x = 26 + (i / 60) * (w - 52);
      const v = (Math.sin(i * 0.22 + t * 1.6 + ph) + Math.sin(i * 0.53 - t * 1.1 + ph) * 0.6 + 1.6) / 3.2;
      const y = h - 30 - v * (h - 120) * amp;
      if (i) g.lineTo(x, y);
      else g.moveTo(x, y);
    }
    g.strokeStyle = c;
    g.lineWidth = 4;
    g.stroke();
    g.lineTo(w - 26, h - 26);
    g.lineTo(26, h - 26);
    g.globalAlpha = 0.14;
    g.fillStyle = c;
    g.fill();
    g.globalAlpha = 1;
  });
}

export function threatPanel(g, w, h, t) {
  bg(g, w, h, '#0e181e', '#172832');
  text(g, 'Threat detection', 26, 48, 26, W, { weight: 700 });
  radar(g, w * 0.3, h * 0.58, h * 0.32, t);
  ['Failed logins', 'Port scans', 'New devices', 'File changes'].forEach((s, i) => {
    const y = 108 + i * ((h - 130) / 4);
    const v = 0.25 + 0.6 * Math.abs(Math.sin(t * 0.35 + i * 1.7));
    text(g, s, w * 0.56, y, 20, '#c8e0d7');
    rr(g, w * 0.56, y + 12, w * 0.38, 12, 6, 'rgba(162,189,179,.22)');
    rr(g, w * 0.56, y + 12, w * 0.38 * v, 12, 6, v > 0.72 ? C.red : C.cyan);
  });
}

export function logPanel(g, w, h, t) {
  bg(g, w, h, '#0e181e', '#172832');
  text(g, 'Event log', 26, 48, 26, W, { weight: 700 });
  const kinds = [
    ['login ok', C.green],
    ['http GET /', '#bbe3d4'],
    ['dns query', '#bbe3d4'],
    ['login failed', C.red],
    ['db write', C.green],
    ['tls handshake', '#bbe3d4'],
  ];
  const s = Math.floor(t * 2.2);
  const rows = Math.floor((h - 80) / 34);
  for (let r = 0; r < rows; r += 1) {
    const k = s + rows - r;
    const [label, c] = kinds[(k * 5 + ((k / 3) | 0)) % kinds.length];
    const y = 92 + r * 34;
    text(g, `10.0.${k % 4}.${(k * 37) % 250}`, 26, y, 19, '#a2bdb3', { mono: true, weight: 500 });
    text(g, label, w * 0.45, y, 19, c, { mono: true, weight: 500 });
  }
}

/* ---- Project screens: interface sketches of each build ---- */

const PLACEMENT_HEADS = {
  Student: ['Name', 'Course', 'Profile'],
  Recruiter: ['Company', 'Contact', 'Drives'],
  'Placement Management': ['Drive', 'Date', 'Status'],
  'Application Management': ['Applicant', 'Drive', 'Stage'],
  'User Management': ['Account', 'Role', 'Access'],
};

export const placementScreen = (modules) => (g, w, h, t) => {
  bg(g, w, h, '#f3f7fd', '#e4edf9');
  g.fillStyle = '#0c1f45';
  g.fillRect(0, 0, 268, h);
  text(g, 'Placement Portal', 26, 52, 24, '#ffffff', { weight: 800 });
  const active = Math.floor(t / 2.6) % modules.length;
  modules.forEach((m, i) => {
    const y = 92 + i * 62;
    if (i === active) rr(g, 14, y, 240, 48, 10, '#2f7bff');
    text(g, m, 32, y + 31, 18, i === active ? '#ffffff' : '#a9bfe6', { max: 212 });
  });
  text(g, modules[active], 304, 60, 32, '#0c1f45', { weight: 800 });
  const heads = PLACEMENT_HEADS[modules[active]] || ['Record', 'Detail', 'Status'];
  rr(g, 304, 92, w - 334, h - 122, 14, '#ffffff', '#cfdcf0');
  const cw = (w - 334) / 3;
  heads.forEach((s, i) => text(g, s, 328 + i * cw, 130, 18, '#5b7199', { weight: 700 }));
  const into = (t % 2.6) * 7;
  for (let r = 0; r < 7; r += 1) {
    const y = 152 + r * 60;
    if (y > h - 80) break;
    const green = r % 3 === 1;
    g.globalAlpha = Math.max(0, Math.min(1, into - r));
    g.fillStyle = '#e6eef9';
    g.fillRect(318, y, w - 362, 1.5);
    rr(g, 328, y + 20, cw * (0.45 + 0.28 * Math.abs(Math.sin(r * 2.1 + active))), 16, 8, '#b9cbe8');
    rr(g, 328 + cw, y + 20, cw * (0.35 + 0.25 * Math.abs(Math.cos(r * 1.7 + active))), 16, 8, '#d5e0f2');
    rr(g, 328 + cw * 2, y + 14, 106, 28, 14, green ? '#d9f5ea' : '#dbe8ff');
    rr(g, 348 + cw * 2, y + 24, 66, 8, 4, green ? '#22a876' : '#2f7bff');
  }
  g.globalAlpha = 1;
};

export function bluewatchScreen(g, w, h, t) {
  bg(g, w, h, '#091014', '#14242e');
  text(g, 'BlueWatch', 30, 54, 32, W, { weight: 800 });
  text(g, 'Mini SOC login monitoring', 222, 52, 18, '#a2bdb3', { weight: 500 });
  const panel = (x, y, pw, ph) => rr(g, x, y, pw, ph, 14, 'rgba(24,39,48,.9)', 'rgba(22,196,138,.4)');
  panel(30, 80, 330, h - 110);
  radar(g, 195, 262, 138, t);
  text(g, 'Suspicious login check', 195, h - 62, 18, '#c8e0d7', { align: 'center' });
  panel(384, 80, w - 414, 190);
  text(g, 'Login events', 408, 116, 20, W, { weight: 700 });
  const n = 30;
  const bw = (w - 470) / n;
  for (let i = 0; i < n; i += 1) {
    const k = i + Math.floor(t * 1.4);
    const bad = k % 11 === 5;
    const v = bad ? 104 : 22 + 58 * Math.abs(Math.sin(k * 1.3) * Math.cos(k * 0.6));
    g.fillStyle = bad ? C.red : C.cyan;
    g.fillRect(408 + i * bw, 252 - v, bw - 5, v);
  }
  panel(384, 292, w - 414, h - 322);
  const scroll = Math.floor(t * 0.9);
  const rows = Math.floor((h - 350) / 38);
  for (let r = 0; r < rows; r += 1) {
    const k = scroll + rows - r;
    const bad = k % 7 === 3;
    const y = 326 + r * 38;
    if (bad) rr(g, 394, y - 25, w - 434, 35, 7, 'rgba(255,84,112,.16)');
    const mono = { mono: true, weight: 500 };
    text(g, `user-${String((k * 7) % 23).padStart(2, '0')}`, 410, y, 18, W, mono);
    text(g, bad ? 'repeated failed login' : 'login ok', 530, y, 18, bad ? C.red : C.green, mono);
    text(g, bad ? 'flagged' : 'logged', w - 56, y, 18, bad ? C.red : '#8aa7b2', { ...mono, align: 'right' });
  }
}

/* Yoga skeletons shared by the 2D screen and the 3D figure, feet at y = 0. */
export const JOINTS = ['head', 'neck', 'lSho', 'rSho', 'lElb', 'rElb', 'lWri', 'rWri', 'hip', 'lHip', 'rHip', 'lKne', 'rKne', 'lAnk', 'rAnk'];
export const BONES = [
  ['neck', 'head'], ['neck', 'hip'], ['lSho', 'rSho'], ['lSho', 'lElb'], ['lElb', 'lWri'], ['rSho', 'rElb'], ['rElb', 'rWri'],
  ['lHip', 'rHip'], ['lHip', 'lKne'], ['lKne', 'lAnk'], ['rHip', 'rKne'], ['rKne', 'rAnk'],
];
const pose = (a) => Object.fromEntries(JOINTS.map((j, i) => [j, a[i]]));
const POSES = [
  {
    name: 'Warrior II',
    j: pose([[0.02, 1.62, 0], [0, 1.38, 0], [-0.2, 1.32, 0], [0.2, 1.32, 0], [-0.52, 1.33, 0], [0.52, 1.33, 0], [-0.84, 1.33, 0], [0.84, 1.33, 0], [0, 0.72, 0], [-0.13, 0.72, 0], [0.13, 0.72, 0], [-0.62, 0.62, 0.04], [0.5, 0.36, 0], [-0.64, 0.04, 0.04], [0.92, 0.04, 0]]),
  },
  {
    name: 'Tree',
    j: pose([[0, 1.78, 0], [0, 1.54, 0], [-0.19, 1.48, 0], [0.19, 1.48, 0], [-0.26, 1.82, 0.02], [0.26, 1.82, 0.02], [-0.03, 2.1, 0.04], [0.03, 2.1, 0.04], [0, 0.9, 0], [-0.12, 0.9, 0], [0.12, 0.9, 0], [-0.1, 0.47, 0.02], [0.52, 0.66, 0.1], [-0.08, 0.04, 0], [0.03, 0.5, 0.08]]),
  },
  {
    name: 'Triangle',
    j: pose([[-0.56, 1.2, 0.04], [-0.38, 1.1, 0.02], [-0.33, 0.92, 0.04], [-0.31, 1.26, 0], [-0.48, 0.6, 0.06], [-0.29, 1.58, 0], [-0.58, 0.28, 0.08], [-0.28, 1.9, 0], [0.12, 0.86, 0], [0, 0.84, 0], [0.23, 0.86, 0], [-0.27, 0.44, 0.02], [0.44, 0.46, 0], [-0.56, 0.04, 0.04], [0.68, 0.04, 0]]),
  },
];

export function poseAt(t, hold = 3.4, move = 1.3) {
  const span = hold + move;
  const i = Math.floor(t / span) % POSES.length;
  const u = Math.max(0, ((t % span) - hold) / move);
  const k = u * u * (3 - 2 * u);
  const a = POSES[i];
  const b = POSES[(i + 1) % POSES.length];
  const j = {};
  JOINTS.forEach((n) => {
    j[n] = a.j[n].map((v, c) => v + (b.j[n][c] - v) * k);
  });
  return { j, name: k < 0.5 ? a.name : b.name, settled: k === 0 };
}

const angle = (a, b, c) => {
  const u = [a[0] - b[0], a[1] - b[1]];
  const v = [c[0] - b[0], c[1] - b[1]];
  const cos = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v));
  return Math.round((Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI);
};

export function yogaScreen(g, w, h, t) {
  bg(g, w, h, '#101c23', '#263f4d');
  const { j, name, settled } = poseAt(t);
  const S = h * 0.36;
  const P = ([x, y]) => [w * 0.36 + x * S, h - 74 - y * S];
  g.lineCap = 'round';
  BONES.forEach(([a, b]) => {
    g.strokeStyle = C.cyan;
    g.lineWidth = 9;
    g.beginPath();
    g.moveTo(...P(j[a]));
    g.lineTo(...P(j[b]));
    g.stroke();
  });
  JOINTS.forEach((n) => {
    const [x, y] = P(j[n]);
    g.fillStyle = n === 'head' ? W : C.green;
    g.beginPath();
    g.arc(x, y, n === 'head' ? 24 : 10, 0, 7);
    g.fill();
  });
  const pts = JOINTS.map((n) => P(j[n]));
  const x0 = Math.min(...pts.map((p) => p[0])) - 40;
  const y0 = Math.min(...pts.map((p) => p[1])) - 44;
  const x1 = Math.max(...pts.map((p) => p[0])) + 40;
  const y1 = Math.max(...pts.map((p) => p[1])) + 26;
  g.setLineDash([12, 10]);
  rr(g, x0, y0, x1 - x0, y1 - y0, 10, null, 'rgba(239,248,245,.6)');
  g.setLineDash([]);
  rr(g, w - 326, 40, 290, h - 80, 16, 'rgba(14,24,30,.85)', 'rgba(34,211,238,.35)');
  text(g, 'Pose', w - 300, 84, 18, '#a2bdb3');
  text(g, settled ? name : 'Detecting', w - 300, 124, 34, '#ffffff', { weight: 800 });
  [
    ['Left elbow', 'lSho', 'lElb', 'lWri'],
    ['Right elbow', 'rSho', 'rElb', 'rWri'],
    ['Left knee', 'lHip', 'lKne', 'lAnk'],
    ['Right knee', 'rHip', 'rKne', 'rAnk'],
  ].forEach(([s, a, b, c], i) => {
    const y = 184 + i * 88;
    const d = angle(j[a], j[b], j[c]);
    text(g, s, w - 300, y, 19, '#c8e0d7');
    text(g, `${d}°`, w - 62, y, 22, '#ffffff', { align: 'right', weight: 700 });
    rr(g, w - 300, y + 16, 238, 10, 5, 'rgba(162,189,179,.25)');
    rr(g, w - 300, y + 16, 238 * (d / 180), 10, 5, C.green);
  });
}

export function scraperScreen(g, w, h, t) {
  bg(g, w, h, '#0b1317', '#16252d');
  chromeBar(g, w, 'scraper.py');
  [
    ['page = requests.get(url)', W],
    ['soup = BeautifulSoup(page.text)', W],
    ['', W],
    ["for card in soup.select('.item'):", C.cyan],
    ['    rows.append(parse(card))', W],
    ['', W],
    ['save_csv(rows)', C.green],
  ].forEach(([s, c], i) => text(g, s, 34, 104 + i * 38, 21, c, { mono: true, weight: 500 }));
  const k = (t * 0.55) % 9;
  g.fillStyle = 'rgba(34,211,238,.12)';
  g.fillRect(20, 104 + 3 * 38 - 27, w * 0.54, 76);
  rr(g, w * 0.6, 74, w * 0.37, h - 108, 12, 'rgba(18,30,36,.95)', 'rgba(34,197,139,.5)');
  ['title', 'link', 'text'].forEach((s, i) => text(g, s, w * 0.625 + i * w * 0.115, 112, 19, C.green, { mono: true }));
  for (let r = 0; r < 9; r += 1) {
    g.globalAlpha = Math.max(0, Math.min(1, k - r * 0.85));
    const y = 140 + r * 44;
    for (let c = 0; c < 3; c += 1) {
      const bw = w * (0.05 + 0.045 * Math.abs(Math.sin(r * 1.9 + c)));
      rr(g, w * 0.625 + c * w * 0.115, y, bw, 14, 7, c ? '#387561' : '#b6dbcd');
    }
  }
  g.globalAlpha = 1;
  text(g, `rows: ${Math.min(9, Math.floor(k / 0.85))}`, 34, h - 44, 21, C.green, { mono: true });
}

import React from 'react';
import {
  Activity,
  Bot,
  Box,
  BrainCircuit,
  Database,
  Eye,
  FileSearch,
  Globe,
  Mail,
  Network,
  Radar,
  Server,
  ShieldCheck,
  Terminal,
  Webhook,
  Workflow,
} from 'lucide-react';
import { BRAND_ICONS } from '../data/brandIcons';

const BRAND_KEYS = {
  python: 'python',
  javascript: 'javascript',
  js: 'javascript',
  react: 'react',
  'three.js': 'threejs',
  html5: 'html5',
  css3: 'css3',
  bootstrap: 'bootstrap',
  nodejs: 'nodejs',
  'node.js': 'nodejs',
  express: 'express',
  expressjs: 'express',
  'express.js': 'express',
  php: 'php',
  sqlite: 'sqlite',
  mysql: 'mysql',
  git: 'git',
  github: 'github',
  'git & github': 'github',
  vscode: 'vscode',
  'vs code': 'vscode',
  postman: 'postman',
  virtualbox: 'virtualbox',
  xampp: 'xampp',
  phpmyadmin: 'phpmyadmin',
  linux: 'linux',
  'kali linux': 'kalilinux',
  wireshark: 'wireshark',
  'burp suite': 'burpsuite',
  metasploit: 'metasploit',
  'owasp zap': 'owasp',
  meta: 'meta',
  linkedin: 'linkedin',
  whatsapp: 'whatsapp',
  typescript: 'typescript',
  'next.js': 'nextjs',
  'tailwind css': 'tailwind',
  vite: 'vite',
  'socket.io': 'socketio',
  jwt: 'jwt',
  postgresql: 'postgresql',
  mongodb: 'mongodb',
  npm: 'npm',
  'chrome devtools': 'chrome',
  'claude code': 'claude',
  docker: 'docker',
  'github actions': 'githubactions',
  vercel: 'vercel',
  netlify: 'netlify',
  render: 'render',
};

// Near-white marks follow the text colour so they stay visible in the light theme.
const adaptive = new Set([
  'github', 'git & github', 'express', 'expressjs', 'express.js', 'three.js', 'owasp zap',
  'next.js', 'socket.io', 'jwt', 'vercel', 'render',
]);

/**
 * Brand marks are official vectors (src/data/brandIcons.js); concepts without a
 * brand, such as SIEM or network security, use a line icon.
 */
export default function TechIcon({ name, size = 18, className = '' }) {
  const key = String(name || '').toLowerCase().trim();

  const brand = BRAND_ICONS[BRAND_KEYS[key]];
  if (brand) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d={brand.d} fill={adaptive.has(key) ? 'currentColor' : brand.hex} />
      </svg>
    );
  }

  if (key === 'email') {
    return <Mail size={size} className={className} aria-hidden="true" />;
  }

  if (key === 'linux terminal') {
    return <Terminal size={size} color="#22D3EE" className={className} aria-hidden="true" />;
  }

  if (key === 'rest apis') {
    return <Webhook size={size} color="#38BDF8" className={className} aria-hidden="true" />;
  }
  if (key === 'ci/cd') {
    return <Workflow size={size} color="#10B981" className={className} aria-hidden="true" />;
  }
  if (key === 'helmet' || key === 'bcrypt') {
    return <ShieldCheck size={size} color="#22D3EE" className={className} aria-hidden="true" />;
  }

  // Nmap
  if (key === 'nmap') {
    return <Radar size={size} color="#38BDF8" className={className} aria-hidden="true" />;
  }

  // SIEM
  if (key === 'siem' || key === 'soc monitoring') {
    return <Activity size={size} color="#22D3EE" className={className} aria-hidden="true" />;
  }

  // Network Security
  if (key === 'network security') {
    return <Network size={size} color="#38BDF8" className={className} aria-hidden="true" />;
  }

  // Google / Meta
  if (key === 'google') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.84z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.28v3.11A12 12 0 0 0 12 24z" />
        <path fill="#FBBC05" d="M5.28 14.27a7.2 7.2 0 0 1 0-4.54V6.62H1.28a12 12 0 0 0 0 10.76l4-3.11z" />
        <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.11c.95-2.85 3.6-4.96 6.72-4.96z" />
      </svg>
    );
  }

  // AI / ML / Web Scraping / Security concepts
  if (key.includes('artificial intelligence') || key.includes('machine learning') || key.includes('ai & ml')) {
    return <BrainCircuit size={size} color="#10B981" className={className} aria-hidden="true" />;
  }
  if (key.includes('scraping')) {
    return <Bot size={size} color="#10B981" className={className} aria-hidden="true" />;
  }
  if (key.includes('login log')) {
    return <FileSearch size={size} color="#22D3EE" className={className} aria-hidden="true" />;
  }
  if (key.includes('monitoring') || key.includes('soc')) {
    return <Activity size={size} color="#22D3EE" className={className} aria-hidden="true" />;
  }
  if (key.includes('blue team') || key.includes('information security')) {
    return <ShieldCheck size={size} color="#10B981" className={className} aria-hidden="true" />;
  }
  if (key.includes('database') || key.includes('sql')) {
    return <Database size={size} color="#38BDF8" className={className} aria-hidden="true" />;
  }
  if (key.includes('server')) {
    return <Server size={size} color="#10B981" className={className} aria-hidden="true" />;
  }
  if (key.includes('web')) {
    return <Globe size={size} color="#38BDF8" className={className} aria-hidden="true" />;
  }
  if (key.includes('3d')) {
    return <Box size={size} color="#22D3EE" className={className} aria-hidden="true" />;
  }
  return <Eye size={size} color="#22D3EE" className={className} aria-hidden="true" />;
}

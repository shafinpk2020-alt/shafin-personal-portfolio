import React from 'react';
import { Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 2,
        background: 'var(--bg-secondary)',
        color: 'var(--text-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        paddingBlock: '3rem 2rem',
      }}
    >
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div>
            <a
              href="#home"
              className="brand-logo"
              style={{ color: 'var(--text-main)', marginBottom: '0.65rem' }}
            >
              <span className="brand-mark" aria-hidden="true">
                <ShieldCheck size={18} color="var(--accent-neon)" />
              </span>
              <span>
                SHAFIN<span style={{ color: 'var(--accent-neon)' }}>.PK</span>
              </span>
            </a>
            <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.96rem', marginBottom: '0.25rem' }}>
              {PROFILE.name}
            </div>
            <div style={{ color: 'var(--accent-neon)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.55rem' }}>
              {PROFILE.footerIdentity}
            </div>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              &ldquo;{PROFILE.footerTagline}&rdquo;
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.75rem',
                color: 'var(--accent-emerald)',
                marginBottom: '0.8rem',
                letterSpacing: '0.08em',
              }}
            >
              NAVIGATION
            </div>
            <ul className="footer-nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{ fontSize: '0.88rem', color: 'var(--text-main)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links Column */}
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.75rem',
                color: 'var(--accent-neon)',
                marginBottom: '0.8rem',
                letterSpacing: '0.08em',
              }}
            >
              PROFILES
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="badge"
                style={{
                  background: 'var(--bg-card)',
                  color: 'var(--text-main)',
                  borderColor: 'var(--border-strong)',
                  padding: '0.45rem 0.85rem',
                }}
              >
                <Github size={15} color="var(--accent-neon)" />
                GitHub
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="badge"
                style={{
                  background: 'var(--bg-card)',
                  color: 'var(--text-main)',
                  borderColor: 'var(--border-strong)',
                  padding: '0.45rem 0.85rem',
                }}
              >
                <Linkedin size={15} color="var(--accent-emerald)" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="badge"
                style={{
                  background: 'var(--bg-card)',
                  color: 'var(--text-main)',
                  borderColor: 'var(--border-strong)',
                  padding: '0.45rem 0.85rem',
                }}
              >
                <Mail size={15} color="var(--accent-lime)" />
                Email
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.35rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>© {year} {PROFILE.displayName}. Built with React, Three.js, Node.js &amp; Express.</span>
          <span className="font-mono" style={{ fontSize: '0.76rem' }}>
            {PROFILE.fusionBanner}
          </span>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: '#060A14',
        color: '#94A3B8',
        borderTop: '1px solid rgba(148, 163, 184, 0.14)',
        paddingBlock: '3rem 2rem',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2rem',
            paddingBottom: '2rem',
            borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
          }}
        >
          {/* Brand Column */}
          <div>
            <a
              href="#home"
              className="brand-logo"
              style={{ color: '#F8FAFC', marginBottom: '0.65rem' }}
            >
              <span className="brand-mark" aria-hidden="true">
                <ShieldCheck size={18} color="#22D3A6" />
              </span>
              <span>
                SHAFIN<span style={{ color: '#38BDF8' }}>.PK</span>
              </span>
            </a>
            <div style={{ fontWeight: 700, color: '#F8FAFC', fontSize: '0.96rem', marginBottom: '0.25rem' }}>
              {PROFILE.name}
            </div>
            <div style={{ color: '#22D3A6', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.55rem' }}>
              {PROFILE.footerIdentity}
            </div>
            <p style={{ margin: 0, fontSize: '0.86rem', color: '#94A3B8' }}>
              &ldquo;{PROFILE.footerTagline}&rdquo;
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.75rem',
                color: '#38BDF8',
                marginBottom: '0.8rem',
                letterSpacing: '0.08em',
              }}
            >
              NAVIGATION
            </div>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(100px, 1fr))',
                gap: '0.45rem 1rem',
              }}
            >
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{ fontSize: '0.88rem', color: '#CBD5E1' }}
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
                color: '#22D3A6',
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
                  background: '#101827',
                  color: '#F8FAFC',
                  borderColor: 'rgba(148, 163, 184, 0.2)',
                  padding: '0.45rem 0.85rem',
                }}
              >
                <Github size={15} />
                GitHub
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="badge"
                style={{
                  background: '#101827',
                  color: '#F8FAFC',
                  borderColor: 'rgba(148, 163, 184, 0.2)',
                  padding: '0.45rem 0.85rem',
                }}
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="badge"
                style={{
                  background: '#101827',
                  color: '#F8FAFC',
                  borderColor: 'rgba(148, 163, 184, 0.2)',
                  padding: '0.45rem 0.85rem',
                }}
              >
                <Mail size={15} />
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
            color: '#64748B',
          }}
        >
          <span>© {year} {PROFILE.displayName}. Built with React, Node.js &amp; Express.</span>
          <span className="font-mono" style={{ fontSize: '0.76rem' }}>
            {PROFILE.fusionBanner}
          </span>
        </div>
      </div>
    </footer>
  );
}

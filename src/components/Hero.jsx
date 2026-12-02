import React from 'react';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Laptop,
  Linkedin,
  Lock,
  Mail,
  Send,
  Shield,
  Sparkles,
} from 'lucide-react';
import { HERO_IDENTITY_CARDS, PROFILE } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="hero-section cyber-grid-bg">
      <div
        className="hero-orb"
        style={{
          width: 420,
          height: 420,
          top: '-100px',
          left: '-90px',
          background: 'var(--accent-dev)',
        }}
        aria-hidden="true"
      />
      <div
        className="hero-orb"
        style={{
          width: 380,
          height: 380,
          bottom: '-80px',
          right: '-80px',
          background: 'var(--accent-sec)',
        }}
        aria-hidden="true"
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-grid">
          {/* Left Column: Identity, Headline & CTAs */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.6rem',
                marginBottom: '1.15rem',
              }}
            >
              <span className="badge badge-sec" style={{ padding: '0.38rem 0.85rem' }}>
                <span className="status-dot" aria-hidden="true" />
                {PROFILE.availability}
              </span>
              <span className="badge badge-hybrid font-mono">
                <Sparkles size={13} />
                {PROFILE.fusionBanner}
              </span>
            </div>

            <p
              className="font-mono"
              style={{
                margin: '0 0 0.45rem',
                fontSize: '0.88rem',
                fontWeight: 600,
                letterSpacing: '0.14em',
                color: 'var(--accent-dev)',
              }}
            >
              {PROFILE.greeting}
            </p>

            <h1
              style={{
                fontSize: 'clamp(2.15rem, 4.8vw, 3.55rem)',
                fontWeight: 800,
                letterSpacing: '-0.025em',
                marginBottom: '0.6rem',
              }}
            >
              {PROFILE.name}
            </h1>

            <p
              style={{
                margin: '0 0 0.85rem',
                fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
                fontWeight: 600,
                color: 'var(--accent-sec)',
              }}
            >
              {PROFILE.role}
            </p>

            <h2
              className="text-gradient-fusion"
              style={{
                fontSize: 'clamp(1.25rem, 2.3vw, 1.65rem)',
                fontWeight: 700,
                marginBottom: '1rem',
              }}
            >
              &ldquo;{PROFILE.headline}&rdquo;
            </h2>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.02rem',
                maxWidth: '610px',
                margin: '0 0 1.65rem',
              }}
            >
              {PROFILE.heroDescription}
            </p>

            {/* Action Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.8rem',
                marginBottom: '1.65rem',
              }}
            >
              <a href="#projects" className="btn btn-primary">
                Explore My Projects
                <ArrowRight size={17} />
              </a>
              <a
                href={PROFILE.resumeFile}
                download={PROFILE.resumeFileName}
                className="btn btn-sec"
              >
                <Download size={17} />
                Download Resume
              </a>
              <a href="#contact" className="btn btn-outline">
                <Send size={16} />
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
              <span
                className="font-mono"
                style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginRight: '0.25rem' }}
              >
                CONNECT //
              </span>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="badge"
                style={{ padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}
              >
                <Github size={15} />
                GitHub
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="badge"
                style={{ padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="badge"
                style={{ padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}
              >
                <Mail size={15} />
                Email
              </a>
            </div>

            {/* Two Visually Connected Identity Cards */}
            <div className="hero-identity-grid">
              {HERO_IDENTITY_CARDS.map((card) => {
                const isDev = card.accent === 'dev';
                return (
                  <div
                    key={card.id}
                    className={`glass-card ${isDev ? 'card-dev' : 'card-sec'}`}
                    style={{
                      padding: '1.15rem 1.25rem',
                      borderTop: `2px solid ${isDev ? 'var(--accent-dev)' : 'var(--accent-sec)'}`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '0.6rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <span
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: '0.55rem',
                            display: 'grid',
                            placeItems: 'center',
                            background: isDev ? 'var(--accent-dev-soft)' : 'var(--accent-sec-soft)',
                            color: isDev ? 'var(--accent-dev)' : 'var(--accent-sec)',
                          }}
                        >
                          {isDev ? <Code2 size={18} /> : <Shield size={18} />}
                        </span>
                        <h3 style={{ fontSize: '0.88rem', fontWeight: 700, letterSpacing: '0.03em' }}>
                          {card.title}
                        </h3>
                      </div>
                      <span style={{ color: 'var(--text-muted)' }}>
                        {isDev ? <Laptop size={16} /> : <Lock size={16} />}
                      </span>
                    </div>
                    <p
                      style={{
                        margin: '0 0 0.75rem',
                        fontSize: '0.86rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.55,
                      }}
                    >
                      {card.description}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`badge ${isDev ? 'badge-dev' : 'badge-sec'}`}
                          style={{ fontSize: '0.72rem' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sophisticated Developer Workstation + Security Network Illustration */}
          <div className="glass-card" style={{ padding: '1.35rem', position: 'relative' }}>
            {/* Top Window Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '0.9rem',
                marginBottom: '1rem',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span style={{ width: 10, height: 10, borderRadius: 99, background: '#38BDF8' }} />
                <span style={{ width: 10, height: 10, borderRadius: 99, background: '#22D3A6' }} />
                <span style={{ width: 10, height: 10, borderRadius: 99, background: '#8B5CF6' }} />
                <span
                  className="font-mono"
                  style={{ marginLeft: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}
                >
                  shafin-workspace // fusion.arch
                </span>
              </div>
              <span className="badge badge-sec font-mono" style={{ fontSize: '0.7rem' }}>
                <Shield size={12} />
                SEC-CONSCIOUS
              </span>
            </div>

            {/* Dual Workstation + Network Graphic */}
            <div
              style={{
                background: 'var(--bg-inset)',
                borderRadius: '0.85rem',
                border: '1px solid var(--border-subtle)',
                padding: '1.15rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.75rem',
                }}
              >
                <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--accent-dev)' }}>
                  01 / APPLICATION STACK
                </span>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Node.js • Express.js • SQLite • Python
                </span>
              </div>

              <pre
                className="font-mono"
                style={{
                  margin: 0,
                  fontSize: '0.78rem',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                  overflowX: 'auto',
                }}
              >
                <code>
                  <span style={{ color: 'var(--accent-highlight)' }}>const</span>{' '}
                  <span style={{ color: 'var(--text-main)' }}>portfolio</span> = {'{\n'}
                  {'  '}builder: <span style={{ color: 'var(--accent-dev)' }}>&quot;Mohammed Shafin PK&quot;</span>,{'\n'}
                  {'  '}focus: [<span style={{ color: 'var(--accent-dev)' }}>&quot;Full Stack Web&quot;</span>,{' '}
                  <span style={{ color: 'var(--accent-sec)' }}>&quot;Blue Team&quot;</span>],{'\n'}
                  {'  '}approach: <span style={{ color: 'var(--accent-sec)' }}>&quot;Develop &amp; Protect&quot;</span>{'\n'}
                  {'}'};
                </code>
              </pre>
            </div>

            {/* Security Network Visual Diagram */}
            <div
              style={{
                background: 'var(--bg-inset)',
                borderRadius: '0.85rem',
                border: '1px solid var(--border-subtle)',
                padding: '1rem 1.15rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.7rem',
                }}
              >
                <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--accent-sec)' }}>
                  02 / SECURITY &amp; MONITORING LAYER
                </span>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Login Logs • SOC • Events
                </span>
              </div>

              <svg
                viewBox="0 0 380 135"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Abstract architecture connecting web application layers with cybersecurity monitoring"
              >
                {/* Connecting flow lines */}
                <path
                  d="M68 68 C115 68, 125 34, 172 34"
                  fill="none"
                  stroke="var(--accent-dev)"
                  strokeWidth="1.8"
                  className="flow-line"
                />
                <path
                  d="M68 68 C115 68, 125 102, 172 102"
                  fill="none"
                  stroke="var(--accent-sec)"
                  strokeWidth="1.8"
                  className="flow-line"
                />
                <path
                  d="M208 34 C255 34, 265 68, 312 68"
                  fill="none"
                  stroke="var(--accent-highlight)"
                  strokeWidth="1.8"
                  className="flow-line"
                />
                <path
                  d="M208 102 C255 102, 265 68, 312 68"
                  fill="none"
                  stroke="var(--accent-sec)"
                  strokeWidth="1.8"
                  className="flow-line"
                />

                {/* Left Node: UI/API */}
                <rect
                  x="10"
                  y="44"
                  width="64"
                  height="48"
                  rx="10"
                  fill="var(--bg-card)"
                  stroke="var(--accent-dev)"
                  strokeWidth="1.5"
                />
                <text
                  x="42"
                  y="65"
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="10"
                  fontWeight="700"
                >
                  WEB UI
                </text>
                <text
                  x="42"
                  y="80"
                  textAnchor="middle"
                  fill="var(--accent-dev)"
                  fontSize="8.5"
                >
                  &amp; API
                </text>

                {/* Top Mid Node: Database */}
                <rect
                  x="148"
                  y="12"
                  width="84"
                  height="42"
                  rx="10"
                  fill="var(--bg-card)"
                  stroke="var(--accent-highlight)"
                  strokeWidth="1.5"
                />
                <text
                  x="190"
                  y="31"
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  SQLite / MySQL
                </text>
                <text
                  x="190"
                  y="44"
                  textAnchor="middle"
                  fill="var(--text-secondary)"
                  fontSize="8"
                >
                  Data Layer
                </text>

                {/* Bottom Mid Node: Monitoring */}
                <rect
                  x="148"
                  y="81"
                  width="84"
                  height="42"
                  rx="10"
                  fill="var(--bg-card)"
                  stroke="var(--accent-sec)"
                  strokeWidth="1.5"
                />
                <text
                  x="190"
                  y="100"
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  Login Logs
                </text>
                <text
                  x="190"
                  y="113"
                  textAnchor="middle"
                  fill="var(--accent-sec)"
                  fontSize="8"
                >
                  BlueWatch
                </text>

                {/* Right Node: Shield */}
                <rect
                  x="304"
                  y="42"
                  width="66"
                  height="52"
                  rx="12"
                  fill="var(--bg-card)"
                  stroke="var(--accent-sec)"
                  strokeWidth="1.8"
                />
                <path
                  d="M337 51 L349 56 V65 C349 73 344 79 337 82 C330 79 325 73 325 65 V56 L337 51 Z"
                  fill="var(--accent-sec-soft)"
                  stroke="var(--accent-sec)"
                  strokeWidth="1.6"
                />
                <text
                  x="337"
                  y="90"
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize="8"
                  fontWeight="700"
                >
                  SECURE
                </text>
              </svg>
            </div>

            {/* Bottom Summary Pills */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.75rem',
                marginTop: '1rem',
              }}
            >
              <div
                style={{
                  padding: '0.7rem 0.85rem',
                  borderRadius: '0.65rem',
                  background: 'var(--bg-inset)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  ACADEMIC TRACK
                </div>
                <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>BCA • Grad April 2027</div>
              </div>
              <div
                style={{
                  padding: '0.7rem 0.85rem',
                  borderRadius: '0.65rem',
                  background: 'var(--bg-inset)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  LOCATION
                </div>
                <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>Kerala, India</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

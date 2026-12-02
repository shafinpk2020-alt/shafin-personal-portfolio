import React, { useState } from 'react';
import { Award, Calendar, CheckCircle2, Code2, ShieldCheck, Sparkles } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications() {
  const [domainFilter, setDomainFilter] = useState('all');

  const filtered = CERTIFICATIONS.filter(
    (c) => domainFilter === 'all' || c.domain === domainFilter
  );

  return (
    <section id="certifications" className="section section-alt">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.25rem',
            marginBottom: '2.5rem',
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">04 / CERTIFICATIONS &amp; PROFESSIONAL LEARNING</span>
            <h2 className="section-title">Verified Credentials &amp; Coursework</h2>
            <p className="section-subtitle">
              Structured learning across cybersecurity fundamentals, blue team defense, full stack development, and Python programming.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter certifications"
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              gap: '0.4rem',
              padding: '0.35rem',
              borderRadius: '0.75rem',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {[
              { key: 'all', label: 'All (7)' },
              { key: 'sec', label: 'Cybersecurity' },
              { key: 'dev', label: 'Development' },
              { key: 'hybrid', label: 'AI & Privacy' },
            ].map((tab) => {
              const active = domainFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setDomainFilter(tab.key)}
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: '0.52rem',
                    border: 'none',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    background: active ? 'var(--accent-sec-soft)' : 'transparent',
                    color: active ? 'var(--accent-sec)' : 'var(--text-secondary)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid-3">
          {filtered.map((cert) => {
            const isSec = cert.domain === 'sec';
            const isHybrid = cert.domain === 'hybrid';
            const badgeClass = isSec ? 'badge-sec' : isHybrid ? 'badge-hybrid' : 'badge-dev';
            const cardClass = isSec ? 'card-sec' : isHybrid ? 'card-hybrid' : 'card-dev';
            const accent = isSec
              ? 'var(--accent-sec)'
              : isHybrid
              ? 'var(--accent-highlight)'
              : 'var(--accent-dev)';
            const soft = isSec
              ? 'var(--accent-sec-soft)'
              : isHybrid
              ? 'var(--accent-highlight-soft)'
              : 'var(--accent-dev-soft)';

            const Icon = isSec ? ShieldCheck : isHybrid ? Sparkles : Code2;

            return (
              <article
                key={cert.id}
                className={`glass-card ${cardClass}`}
                style={{
                  padding: '1.4rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <span
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: '0.65rem',
                        display: 'grid',
                        placeItems: 'center',
                        background: soft,
                        color: accent,
                      }}
                    >
                      <Icon size={20} />
                    </span>
                    <span className={`badge ${badgeClass}`} style={{ fontSize: '0.73rem' }}>
                      <Award size={12} />
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.06rem', fontWeight: 700, marginBottom: '0.55rem' }}>
                    {cert.title}
                  </h3>
                  <p style={{ margin: '0 0 1rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {cert.details}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    fontSize: '0.78rem',
                  }}
                >
                  {cert.date ? (
                    <span
                      className="font-mono"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <Calendar size={13} color={accent} />
                      {cert.date}
                    </span>
                  ) : (
                    <span
                      className="font-mono"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <CheckCircle2 size={13} color={accent} />
                      Credential Earned
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

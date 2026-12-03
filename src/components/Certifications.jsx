import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, Code2, Eye, ShieldCheck, Sparkles, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Certifications() {
  const [domainFilter, setDomainFilter] = useState('all');
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  const filtered = CERTIFICATIONS.filter(
    (c) => domainFilter === 'all' || c.domain === domainFilter
  );

  return (
    <section id="certifications" className="section section-alt">
      <div className="container">
        <div className="section-header-row">
          <motion.div
            className="section-header"
            style={{ marginBottom: 0 }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">04 / CERTIFICATIONS &amp; CREDENTIALS</span>
            <h2 className="section-title">Verified Certifications Gallery</h2>
            <p className="section-subtitle">
              Structured coursework and credentials across cybersecurity, blue team defense, information security, full stack development, and Python.
            </p>
          </motion.div>

          <div
            role="group"
            aria-label="Filter certifications"
            className="filter-bar"
          >
            {[
              { key: 'all', label: `All (${CERTIFICATIONS.length})` },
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
                  className={`filter-tab${active ? ' is-active-sec' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid-3">
          {filtered.map((cert, idx) => {
            const isSec = cert.domain === 'sec';
            const isHybrid = cert.domain === 'hybrid';
            const badgeClass = isSec ? 'badge-sec' : isHybrid ? 'badge-hybrid' : 'badge-dev';
            const cardClass = isSec ? 'card-sec' : isHybrid ? 'card-hybrid' : 'card-dev';
            const accent = isSec
              ? 'var(--accent-neon)'
              : isHybrid
              ? 'var(--accent-lime)'
              : 'var(--accent-emerald)';
            const soft = isSec
              ? 'var(--accent-neon-soft)'
              : isHybrid
              ? 'var(--accent-lime-soft)'
              : 'var(--accent-emerald-soft)';

            const Icon = isSec ? ShieldCheck : isHybrid ? Sparkles : Code2;

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
              >
                <TiltCard maxTilt={4}>
                  <article
                    className={`glass-card card-pad ${cardClass}`}
                    style={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      borderTop: `2px solid ${accent}`,
                    }}
                  >
                    <div>
                      <div className="cert-card-header">
                        <span
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: '0.65rem',
                            display: 'grid',
                            placeItems: 'center',
                            background: soft,
                            color: accent,
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={20} />
                        </span>
                        <span className={`badge ${badgeClass}`} style={{ fontSize: '0.73rem' }}>
                          <Award size={12} />
                          <span>{cert.issuer}</span>
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.55rem' }}>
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
                        flexWrap: 'wrap',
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
                          Verified Credential
                        </span>
                      )}

                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ minHeight: 30, padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
                        onClick={() => setSelectedCert(cert)}
                      >
                        <Eye size={13} />
                        Details
                      </button>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Certificate Verification Detail Modal */}
      {selectedCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
        >
          <div className="modal-panel" style={{ maxWidth: '560px' }} onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '1rem',
              }}
            >
              <div>
                <span className="badge badge-sec font-mono" style={{ marginBottom: '0.55rem' }}>
                  <Award size={12} />
                  {selectedCert.issuer}
                </span>
                <h3 id="cert-modal-title" style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate details"
              >
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                padding: '1rem',
                borderRadius: '0.85rem',
                background: 'var(--bg-inset)',
                border: '1px solid var(--border-subtle)',
                display: 'grid',
                gap: '0.65rem',
                marginBottom: '1.25rem',
                fontSize: '0.9rem',
              }}
            >
              <div>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  ISSUING ORGANIZATION
                </span>
                <div style={{ fontWeight: 600 }}>{selectedCert.issuer}</div>
              </div>
              {selectedCert.instructorNote && (
                <div>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    INSTRUCTORS
                  </span>
                  <div>{selectedCert.instructorNote}</div>
                </div>
              )}
              <div>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  COMPLETION STATUS
                </span>
                <div>{selectedCert.date ? `Completed on ${selectedCert.date}` : 'Completed (Verified in Resume)'}</div>
              </div>
              <div>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  SUMMARY
                </span>
                <div style={{ color: 'var(--text-secondary)' }}>{selectedCert.details}</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setSelectedCert(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

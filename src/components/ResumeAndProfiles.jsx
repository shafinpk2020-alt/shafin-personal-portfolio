import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FileClock,
  FileText,
  Github,
  Linkedin,
  Mail,
  X,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  PROFILE,
  PROJECTS,
  RESUME_LIBRARY,
  SKILL_DOMAINS,
  STRENGTHS,
} from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function ResumeAndProfiles() {
  const [selectedCv, setSelectedCv] = useState(null);
  const [previewMode, setPreviewMode] = useState('pdf'); // 'pdf' | 'summary'

  const primaryAvailableCv =
    RESUME_LIBRARY.find((cv) => cv.available && cv.fileUrl) || {
      title: 'General Professional CV',
      fileUrl: PROFILE.resumeFile,
      fileName: PROFILE.resumeFileName,
    };

  useEffect(() => {
    if (!selectedCv) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCv(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCv]);

  const allSkillCategories = [
    ...SKILL_DOMAINS.development.categories,
    ...SKILL_DOMAINS.cybersecurity.categories,
  ];

  const openPreviewModal = (cv) => {
    setSelectedCv(cv);
    setPreviewMode('pdf');
  };

  return (
    <section id="resume" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">09 / RESUME &amp; CV LIBRARY</span>
          <h2 className="section-title">My CV &amp; Professional Profiles</h2>
          <p className="section-subtitle">
            Browse, preview in-browser, or download my verified resume PDF documents, and connect directly across GitHub, LinkedIn, and Email.
          </p>
        </motion.div>

        {/* Multiple CV / Resume PDF Cards Grid */}
        <div className="grid-3" style={{ marginBottom: '2rem' }}>
          {RESUME_LIBRARY.map((cv, idx) => {
            const isSec = cv.accent === 'sec';
            const isHybrid = cv.accent === 'hybrid';
            const accentColor = isSec
              ? 'var(--accent-neon)'
              : isHybrid
              ? 'var(--accent-lime)'
              : 'var(--accent-emerald)';
            const softBg = isSec
              ? 'var(--accent-neon-soft)'
              : isHybrid
              ? 'var(--accent-lime-soft)'
              : 'var(--accent-emerald-soft)';
            const borderCol = isSec
              ? 'var(--accent-neon-border)'
              : isHybrid
              ? 'var(--accent-lime-border)'
              : 'var(--accent-emerald-border)';
            const cardClass = isSec ? 'card-sec' : isHybrid ? 'card-hybrid' : 'card-dev';

            return (
              <motion.div
                key={cv.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <TiltCard maxTilt={5}>
                  <article
                    className={`glass-card card-pad ${cardClass}`}
                    style={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      borderTop: `3px solid ${accentColor}`,
                      opacity: cv.available ? 1 : 0.86,
                    }}
                  >
                    <div>
                      {/* PDF Document Thumbnail Header */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: '0.75rem',
                          marginBottom: '1.05rem',
                        }}
                      >
                        <div
                          style={{
                            width: 54,
                            height: 62,
                            borderRadius: '0.75rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.18rem',
                            background: softBg,
                            border: `1px solid ${borderCol}`,
                            boxShadow: cv.available ? '0 0 22px rgba(0, 255, 136, 0.14)' : 'none',
                            color: accentColor,
                            flexShrink: 0,
                          }}
                        >
                          {cv.available ? <FileCheck2 size={22} /> : <FileClock size={22} />}
                          <span className="font-mono" style={{ fontSize: '0.62rem', fontWeight: 700 }}>
                            PDF
                          </span>
                        </div>

                        <span
                          className={`badge ${
                            cv.available
                              ? 'badge-sec'
                              : isHybrid
                              ? 'badge-hybrid'
                              : 'badge-silver'
                          } font-mono`}
                          style={{ fontSize: '0.7rem' }}
                        >
                          {cv.badge}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                        {cv.title}
                      </h3>

                      <p
                        style={{
                          margin: '0 0 1.15rem',
                          fontSize: '0.88rem',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.6,
                        }}
                      >
                        {cv.description}
                      </p>
                    </div>

                    <div>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '0.72rem',
                          color: cv.available ? accentColor : 'var(--text-muted)',
                          paddingTop: '0.8rem',
                          marginBottom: '0.9rem',
                          borderTop: '1px solid var(--border-subtle)',
                        }}
                      >
                        {cv.meta}
                      </div>

                      {cv.available && cv.fileUrl ? (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                          <button
                            type="button"
                            className="btn btn-sec btn-sm"
                            style={{ flex: '1 1 120px' }}
                            onClick={() => openPreviewModal(cv)}
                          >
                            <Eye size={15} />
                            Preview PDF
                          </button>
                          <a
                            href={cv.fileUrl}
                            download={cv.fileName}
                            className="btn btn-primary btn-sm"
                            style={{ flex: '1 1 120px' }}
                          >
                            <Download size={15} />
                            Download PDF
                          </a>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            style={{ width: '100%' }}
                            onClick={() => openPreviewModal(primaryAvailableCv)}
                          >
                            <Eye size={15} />
                            Preview General CV Instead
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Preserved Professional Profiles Row: GitHub, LinkedIn, Email */}
        <div className="grid-3">
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card card-dev"
            style={{
              padding: '1rem 1.15rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '0.65rem',
                  display: 'grid',
                  placeItems: 'center',
                  background: 'var(--accent-emerald-soft)',
                  border: '1px solid var(--accent-emerald-border)',
                  flexShrink: 0,
                }}
              >
                <Github size={19} color="var(--accent-emerald)" />
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>GitHub Profile</div>
                <div className="font-mono break-anywhere" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  github.com/shafinpk2020-alt
                </div>
              </div>
            </div>
            <ExternalLink size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
          </a>

          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card card-sec"
            style={{
              padding: '1rem 1.15rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '0.65rem',
                  display: 'grid',
                  placeItems: 'center',
                  background: 'var(--accent-neon-soft)',
                  border: '1px solid var(--accent-neon-border)',
                  flexShrink: 0,
                }}
              >
                <Linkedin size={19} color="var(--accent-neon)" />
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>LinkedIn Profile</div>
                <div className="font-mono break-anywhere" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  linkedin.com/in/mohammed-shafin-pk-206096371
                </div>
              </div>
            </div>
            <ExternalLink size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
          </a>

          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="glass-card card-hybrid"
            style={{
              padding: '1rem 1.15rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '0.65rem',
                  display: 'grid',
                  placeItems: 'center',
                  background: 'var(--accent-lime-soft)',
                  border: '1px solid var(--accent-lime-border)',
                  flexShrink: 0,
                }}
              >
                <Mail size={19} color="var(--accent-lime)" />
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Email Contact</div>
                <div className="font-mono break-anywhere" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  {PROFILE.contact.email}
                </div>
              </div>
            </div>
            <ExternalLink size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
          </a>
        </div>
      </div>

      {/* Interactive Resume Preview Modal */}
      {selectedCv && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          onClick={() => setSelectedCv(null)}
        >
          <div
            className="modal-panel"
            style={{ maxWidth: '880px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                paddingBottom: '1rem',
                marginBottom: '1.1rem',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <FileText size={20} color="var(--accent-neon)" />
                <h3 id="resume-preview-title" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                  {selectedCv.title} — {PROFILE.displayName}
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setPreviewMode('pdf')}
                  className={`btn btn-sm ${previewMode === 'pdf' ? 'btn-sec' : 'btn-outline'}`}
                >
                  PDF View
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('summary')}
                  className={`btn btn-sm ${previewMode === 'summary' ? 'btn-sec' : 'btn-outline'}`}
                >
                  Structured Text
                </button>
                <a
                  href={selectedCv.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <ExternalLink size={14} />
                  Open Tab
                </a>
                <a
                  href={selectedCv.fileUrl}
                  download={selectedCv.fileName}
                  className="btn btn-primary btn-sm"
                >
                  <Download size={15} />
                  Download PDF
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setSelectedCv(null)}
                  aria-label="Close resume preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {previewMode === 'pdf' ? (
              <div
                style={{
                  borderRadius: '0.75rem',
                  overflow: 'hidden',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-inset)',
                }}
              >
                <iframe
                  src={selectedCv.fileUrl}
                  title={`${selectedCv.title} PDF Preview`}
                  className="resume-iframe"
                />
              </div>
            ) : (
              <div
                style={{
                  padding: '1.15rem',
                  borderRadius: '0.85rem',
                  background: 'var(--bg-inset)',
                  border: '1px solid var(--border-subtle)',
                  display: 'grid',
                  gap: '1.1rem',
                  fontSize: '0.9rem',
                }}
              >
                <div>
                  <h4 style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>{PROFILE.name}</h4>
                  <div style={{ color: 'var(--accent-neon)', fontWeight: 600, marginBottom: '0.3rem' }}>
                    {PROFILE.role}
                  </div>
                  <div className="break-anywhere" style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                    {PROFILE.contact.location} • {PROFILE.contact.phone} • {PROFILE.contact.email}
                  </div>
                </div>

                <div>
                  <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-lime)', fontSize: '0.78rem' }}>
                    PROFESSIONAL SUMMARY
                  </h5>
                  <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                    {ABOUT_CONTENT.paragraphs.join(' ')}
                  </p>
                </div>

                <div>
                  <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-neon)', fontSize: '0.78rem' }}>
                    EDUCATION
                  </h5>
                  {EDUCATION_TIMELINE.map((e) => (
                    <div key={e.id} style={{ marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--text-main)' }}>{e.degree}</strong> — {e.institution} ({e.period}, {e.score})
                    </div>
                  ))}
                </div>

                <div>
                  <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-emerald)', fontSize: '0.78rem' }}>
                    TECHNICAL SKILLS
                  </h5>
                  {allSkillCategories.map((cat) => (
                    <div key={cat.name} style={{ marginBottom: '0.25rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--text-main)' }}>{cat.name}:</strong>{' '}
                      {cat.items.map((i) => i.name).join(', ')}
                    </div>
                  ))}
                </div>

                <div>
                  <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-emerald)', fontSize: '0.78rem' }}>
                    PROJECTS
                  </h5>
                  {PROJECTS.map((p) => (
                    <div key={p.id} style={{ marginBottom: '0.35rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--text-main)' }}>{p.title}</strong> ({p.techStack.join(', ')}) — {p.description}
                    </div>
                  ))}
                </div>

                <div>
                  <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-neon)', fontSize: '0.78rem' }}>
                    CERTIFICATIONS
                  </h5>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', color: 'var(--text-secondary)' }}>
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.id}>
                        {c.issuer} — {c.title}
                        {c.date ? ` (${c.date})` : ''}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-mono" style={{ margin: '0 0 0.35rem', color: 'var(--accent-lime)', fontSize: '0.78rem' }}>
                    PROFESSIONAL STRENGTHS
                  </h5>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    {STRENGTHS.map((s) => s.name).join(' • ')}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

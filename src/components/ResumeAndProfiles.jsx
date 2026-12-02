import React, { useState, useEffect } from 'react';
import {
  Download,
  ExternalLink,
  Eye,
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
  SKILL_DOMAINS,
  STRENGTHS,
} from '../data/portfolioData';

export default function ResumeAndProfiles() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewMode, setPreviewMode] = useState('pdf'); // 'pdf' | 'summary'

  useEffect(() => {
    if (!previewOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewOpen]);

  const allSkillCategories = [
    ...SKILL_DOMAINS.development.categories,
    ...SKILL_DOMAINS.cybersecurity.categories,
  ];

  return (
    <section id="resume" className="section section-alt">
      <div className="container">
        <div
          className="glass-card resume-card"
          style={{
            background:
              'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-secondary) 100%)',
            borderColor: 'var(--accent-dev-border)',
          }}
        >
          <div className="resume-split-grid">
            <div>
              <span className="section-eyebrow">09 / RESUME &amp; PROFILES</span>
              <h2 className="section-title" style={{ marginBottom: '0.7rem' }}>
                Professional Identity &amp; Credentials
              </h2>
              <p style={{ margin: '0 0 1.4rem', color: 'var(--text-secondary)' }}>
                Download the latest Resume PDF, preview the uploaded document directly in the browser, or connect via GitHub, LinkedIn, and Email.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href={PROFILE.resumeFile}
                  download={PROFILE.resumeFileName}
                  className="btn btn-primary"
                >
                  <Download size={17} />
                  Download Resume PDF
                </a>
                <button
                  type="button"
                  className="btn btn-sec"
                  onClick={() => {
                    setPreviewMode('pdf');
                    setPreviewOpen(true);
                  }}
                >
                  <Eye size={17} />
                  Resume Preview
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.75rem', minWidth: 0 }}>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card card-dev"
                style={{
                  padding: '0.95rem 1.05rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
                  <Github size={20} color="var(--accent-dev)" style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>GitHub Profile</div>
                    <div className="font-mono break-anywhere" style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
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
                  padding: '0.95rem 1.05rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
                  <Linkedin size={20} color="var(--accent-sec)" style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>LinkedIn Profile</div>
                    <div className="font-mono break-anywhere" style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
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
                  padding: '0.95rem 1.05rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
                  <Mail size={20} color="var(--accent-highlight)" style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>Email Contact</div>
                    <div className="font-mono break-anywhere" style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      {PROFILE.contact.email}
                    </div>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Resume Preview Modal */}
      {previewOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          onClick={() => setPreviewOpen(false)}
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
                <FileText size={20} color="var(--accent-dev)" />
                <h3 id="resume-preview-title" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                  Resume Preview — {PROFILE.displayName}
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
                  href={PROFILE.resumeFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <ExternalLink size={14} />
                  Open Tab
                </a>
                <a
                  href={PROFILE.resumeFile}
                  download={PROFILE.resumeFileName}
                  className="btn btn-primary btn-sm"
                >
                  <Download size={15} />
                  Download PDF
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setPreviewOpen(false)}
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
                  background: '#1E293B',
                }}
              >
                <iframe
                  src={PROFILE.resumeFile}
                  title="Mohammed Shafin PK Uploaded Resume PDF"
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
                  <div style={{ color: 'var(--accent-dev)', fontWeight: 600, marginBottom: '0.3rem' }}>
                    {PROFILE.role}
                  </div>
                  <div className="break-anywhere" style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                    {PROFILE.contact.location} • {PROFILE.contact.phone} • {PROFILE.contact.email}
                  </div>
                </div>

                <div>
                  <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-highlight)', fontSize: '0.78rem' }}>
                    PROFESSIONAL SUMMARY
                  </h5>
                  <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                    {ABOUT_CONTENT.paragraphs.join(' ')}
                  </p>
                </div>

                <div>
                  <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-sec)', fontSize: '0.78rem' }}>
                    EDUCATION
                  </h5>
                  {EDUCATION_TIMELINE.map((e) => (
                    <div key={e.id} style={{ marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--text-main)' }}>{e.degree}</strong> — {e.institution} ({e.period}, {e.score})
                    </div>
                  ))}
                </div>

                <div>
                  <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-dev)', fontSize: '0.78rem' }}>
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
                  <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-dev)', fontSize: '0.78rem' }}>
                    PROJECTS
                  </h5>
                  {PROJECTS.map((p) => (
                    <div key={p.id} style={{ marginBottom: '0.35rem', color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--text-main)' }}>{p.title}</strong> ({p.techStack.join(', ')}) — {p.description}
                    </div>
                  ))}
                </div>

                <div>
                  <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-sec)', fontSize: '0.78rem' }}>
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
                  <h5 className="font-mono" style={{ margin: '0 0 0.35rem', color: 'var(--accent-highlight)', fontSize: '0.78rem' }}>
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

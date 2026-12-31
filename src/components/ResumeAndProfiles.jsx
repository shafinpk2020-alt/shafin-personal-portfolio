import React, { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, Eye, FileText } from 'lucide-react';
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
import { isCoarse } from '../lib/motion';
import { gsap, useGsap } from '../lib/scroll';
import Heading3D from './Heading3D';
import Modal from './Modal';
import TiltCard from './TiltCard';

export default function ResumeAndProfiles() {
  const [selectedCv, setSelectedCv] = useState(null);
  const [previewMode, setPreviewMode] = useState('pdf'); // 'pdf' | 'summary'

  const ref = useRef(null);
  useGsap(ref, () => {
    if (isCoarse()) return;
    gsap.fromTo('.resume-hero .tilt-card-wrap', { y: 40 }, { y: -30, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
  });

  // Entries without a PDF stay in the data file and appear here once one is added.
  const available = RESUME_LIBRARY.filter((cv) => cv.available && cv.fileUrl);

  const allSkillCategories = [
    ...SKILL_DOMAINS.development.categories,
    ...SKILL_DOMAINS.cybersecurity.categories,
  ];

  const openPreviewModal = (cv) => {
    setSelectedCv(cv);
    setPreviewMode('pdf');
  };

  return (
    <section ref={ref} id="resume" className="section">
      <div className="container">
        <Heading3D lead="Preview it here, or download the PDF.">My résumé</Heading3D>

        {available.map((cv) => (
          <div key={cv.id} className="resume-hero">
            <TiltCard maxTilt={14}>
              <button type="button" className="paper-stack" onClick={() => openPreviewModal(cv)} aria-label={`Preview ${cv.title}`}>
                <span className="paper" />
                <span className="paper" />
                <span className="paper paper-top" aria-hidden="true">
                  <strong>{PROFILE.displayName}</strong>
                  <em>{PROFILE.professionalTitle}</em>
                  <b>Education</b>
                  {EDUCATION_TIMELINE.map((e) => (
                    <i key={e.id}>{e.degree}</i>
                  ))}
                  <b>Projects</b>
                  {PROJECTS.map((p) => (
                    <i key={p.id}>{p.title}</i>
                  ))}
                </span>
              </button>
            </TiltCard>
            <div className="resume-copy">
              <h3>{cv.title}</h3>
              <p>{cv.description}</p>
              <div className="project-links">
                <a href={cv.fileUrl} download={cv.fileName} className="btn btn-primary">
                  <Download size={17} />
                  Download PDF
                </a>
                <button type="button" className="btn btn-outline" onClick={() => openPreviewModal(cv)}>
                  <Eye size={17} />
                  Preview
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCv && (
          <Modal key="resume" labelledBy="resume-preview-title" onClose={() => setSelectedCv(null)} maxWidth="900px" closeLabel="Close résumé preview">
              <div className="resume-modal-head">
                <h3 id="resume-preview-title">
                  <FileText size={20} color="var(--accent-neon)" />
                  {selectedCv.title}
                </h3>
                <div className="project-links">
                  <button type="button" onClick={() => setPreviewMode('pdf')} aria-pressed={previewMode === 'pdf'} className={`btn btn-sm ${previewMode === 'pdf' ? 'btn-sec' : 'btn-outline'}`}>
                    PDF
                  </button>
                  <button type="button" onClick={() => setPreviewMode('summary')} aria-pressed={previewMode === 'summary'} className={`btn btn-sm ${previewMode === 'summary' ? 'btn-sec' : 'btn-outline'}`}>
                    Text version
                  </button>
                  <a href={selectedCv.fileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                    <ExternalLink size={15} />
                    Open in new tab
                  </a>
                  <a href={selectedCv.fileUrl} download={selectedCv.fileName} className="btn btn-primary btn-sm">
                    <Download size={15} />
                    Download
                  </a>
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
                    <h5 className="font-mono" style={{ margin: '0 0 0.4rem', color: 'var(--accent-sky)', fontSize: '0.78rem' }}>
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
                    <h5 className="font-mono" style={{ margin: '0 0 0.35rem', color: 'var(--accent-sky)', fontSize: '0.78rem' }}>
                      PROFESSIONAL STRENGTHS
                    </h5>
                    <div style={{ color: 'var(--text-secondary)' }}>
                      {STRENGTHS.map((s) => s.name).join(' • ')}
                    </div>
                  </div>
                </div>
              )}
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}

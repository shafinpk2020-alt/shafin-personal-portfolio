import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  BrainCircuit,
  Code2,
  ExternalLink,
  Eye,
  FileCode2,
  FolderGit2,
  Globe,
  Layers,
  Lock,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import TiltCard from './TiltCard';

function WindowFrame({ title, borderColor, children }) {
  return (
    <div
      style={{
        background: 'var(--bg-inset)',
        border: `1px solid ${borderColor}`,
        borderRadius: '0.85rem',
        marginBottom: '1.15rem',
        overflow: 'hidden',
        boxShadow: '0 12px 28px -12px rgba(0, 0, 0, 0.72)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.45rem 0.75rem',
          background: 'var(--bg-card)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }} aria-hidden="true">
          <span style={{ width: 7, height: 7, borderRadius: 99, background: '#00FF88' }} />
          <span style={{ width: 7, height: 7, borderRadius: 99, background: '#00C978' }} />
          <span style={{ width: 7, height: 7, borderRadius: 99, background: '#C4D1C8', opacity: 0.6 }} />
        </div>
        <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
          {title}
        </span>
      </div>
      <div style={{ padding: '0.85rem 0.95rem' }}>{children}</div>
    </div>
  );
}

function ProjectVisualPreview({ project }) {
  if (project.visualType === 'saas-placement') {
    return (
      <WindowFrame title="placement-portal // 5-modules" borderColor="var(--accent-emerald-border)">
        <div className="preview-header-row">
          <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)' }}>
            PORTAL UI PREVIEW // 5 MODULES
          </span>
          <Users size={14} color="var(--accent-emerald)" />
        </div>
        <div className="placement-modules-grid">
          {project.modules.map((mod) => (
            <div
              key={mod}
              style={{
                padding: '0.48rem 0.65rem',
                borderRadius: '0.5rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.75rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: 99, background: 'var(--accent-emerald)', flexShrink: 0 }} />
              <span>{mod}</span>
            </div>
          ))}
        </div>
      </WindowFrame>
    );
  }

  if (project.visualType === 'soc-bluewatch') {
    return (
      <WindowFrame title="bluewatch-soc // auth-events" borderColor="var(--accent-neon-border)">
        <div className="preview-header-row">
          <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-neon)' }}>
            BLUEWATCH MINI-SOC // EVENT MONITOR
          </span>
          <span className="badge badge-sec font-mono" style={{ fontSize: '0.66rem', padding: '0.12rem 0.45rem' }}>
            <Activity size={11} />
            AUTH LOGS
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }} className="font-mono">
          <div className="soc-log-row">
            <span style={{ color: 'var(--accent-neon)' }}>[LOG] Login Event Tracking</span>
            <span style={{ color: 'var(--text-muted)' }}>SQLite</span>
          </div>
          <div className="soc-log-row">
            <span style={{ color: 'var(--accent-emerald)' }}>[ALERT] Suspicious Login Check</span>
            <span style={{ color: 'var(--text-muted)' }}>Monitored</span>
          </div>
        </div>
      </WindowFrame>
    );
  }

  if (project.visualType === 'ai-yoga') {
    return (
      <WindowFrame title="yoga-pose // cv-workflow.py" borderColor="var(--accent-lime-border)">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.7rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', minWidth: 0 }}>
            <span
              style={{
                width: 38,
                height: 38,
                borderRadius: '0.6rem',
                display: 'grid',
                placeItems: 'center',
                background: 'var(--accent-lime-soft)',
                color: 'var(--accent-lime)',
                flexShrink: 0,
              }}
            >
              <BrainCircuit size={20} />
            </span>
            <div style={{ minWidth: 0 }}>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-lime)' }}>
                AI / COMPUTER VISION
              </div>
              <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>Yoga Pose Detection Workflow</div>
            </div>
          </div>
          <span className="badge badge-hybrid font-mono" style={{ fontSize: '0.7rem' }}>
            ~120 hrs
          </span>
        </div>
      </WindowFrame>
    );
  }

  return (
    <WindowFrame title="python-scraper // extract.py" borderColor="var(--accent-emerald-border)">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.7rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', minWidth: 0 }}>
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: '0.6rem',
              display: 'grid',
              placeItems: 'center',
              background: 'var(--accent-emerald-soft)',
              color: 'var(--accent-emerald)',
              flexShrink: 0,
            }}
          >
            <FileCode2 size={20} />
          </span>
          <div style={{ minWidth: 0 }}>
            <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)' }}>
              PYTHON EXTRACTION
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>Website Data Extraction Script</div>
          </div>
        </div>
        <span className="badge badge-dev font-mono" style={{ fontSize: '0.7rem' }}>
          Python
        </span>
      </div>
    </WindowFrame>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const filtered = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    return p.domain === filter;
  });

  return (
    <section id="projects" className="section">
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
            <span className="section-eyebrow">03 / FEATURED PROJECTS</span>
            <h2 className="section-title">Development &amp; Security Builds</h2>
            <p className="section-subtitle">
              Interactive showcase of full stack applications, defensive monitoring, AI/ML internship work, and Python scripting.
            </p>
          </motion.div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="filter-bar"
          >
            {[
              { key: 'all', label: 'All Projects' },
              { key: 'dev', label: 'Web & Python' },
              { key: 'sec', label: 'Cybersecurity' },
              { key: 'hybrid', label: 'AI / ML' },
            ].map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`filter-tab${active ? ' is-active-dev' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid-2">
          {filtered.map((project, idx) => {
            const isSec = project.domain === 'sec';
            const isHybrid = project.domain === 'hybrid';
            const badgeClass = isSec ? 'badge-sec' : isHybrid ? 'badge-hybrid' : 'badge-dev';
            const cardClass = isSec ? 'card-sec' : isHybrid ? 'card-hybrid' : 'card-dev';
            const accentColor = isSec
              ? 'var(--accent-neon)'
              : isHybrid
              ? 'var(--accent-lime)'
              : 'var(--accent-emerald)';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.06 }}
              >
                <TiltCard maxTilt={4}>
                  <article
                    className={`glass-card card-pad ${cardClass}`}
                    style={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      borderTop: `3px solid ${accentColor}`,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          marginBottom: '0.85rem',
                        }}
                      >
                        <span className={`badge ${badgeClass} font-mono`}>
                          {isSec ? <Shield size={12} /> : isHybrid ? <Layers size={12} /> : <Code2 size={12} />}
                          {project.category}
                        </span>
                        <span className="badge font-mono" style={{ fontSize: '0.72rem' }}>
                          {project.status}
                        </span>
                      </div>

                      <div className="font-mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                        {project.code}
                      </div>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.65rem' }}>
                        {project.title}
                      </h3>
                      <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                        {project.description}
                      </p>

                      <ProjectVisualPreview project={project} />

                      <div style={{ marginBottom: '1rem' }}>
                        <div
                          className="font-mono"
                          style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}
                        >
                          OBJECTIVE
                        </div>
                        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                          {project.objective}
                        </p>
                      </div>
                    </div>

                    <div>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.4rem',
                          paddingTop: '0.95rem',
                          marginBottom: '1.1rem',
                          borderTop: '1px solid var(--border-subtle)',
                        }}
                      >
                        {project.techStack.map((tech) => (
                          <span key={tech} className={`badge ${badgeClass} font-mono`} style={{ fontSize: '0.74rem' }}>
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
                        <button
                          type="button"
                          className={`btn ${isSec ? 'btn-sec' : 'btn-primary'} btn-sm`}
                          onClick={() => setSelectedProject(project)}
                        >
                          <Eye size={15} />
                          View Details
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline btn-sm"
                          >
                            <FolderGit2 size={15} />
                            GitHub
                            <ExternalLink size={13} />
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline btn-sm"
                          >
                            <Globe size={15} />
                            Live Demo
                            <ExternalLink size={13} />
                          </a>
                        )}

                        {!project.githubUrl && !project.liveUrl && (
                          <span
                            className="font-mono"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              fontSize: '0.74rem',
                              color: 'var(--text-muted)',
                            }}
                          >
                            <Lock size={13} />
                            Source on Request
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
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
                <span className="badge badge-sec font-mono" style={{ marginBottom: '0.5rem' }}>
                  {selectedProject.code} • {selectedProject.category}
                </span>
                <h3 id="project-modal-title" style={{ fontSize: '1.45rem', fontWeight: 800 }}>
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.15rem' }}>
              {selectedProject.description}
            </p>

            <ProjectVisualPreview project={selectedProject} />

            <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <h4 style={{ fontSize: '0.92rem', marginBottom: '0.35rem', color: 'var(--accent-neon)' }}>
                  Project Objective
                </h4>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  {selectedProject.objective}
                </p>
              </div>

              {selectedProject.modules && (
                <div>
                  <h4 style={{ fontSize: '0.92rem', marginBottom: '0.45rem', color: 'var(--accent-emerald)' }}>
                    Modules &amp; Structure
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {selectedProject.modules.map((m) => (
                      <span key={m} className="badge badge-dev">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 style={{ fontSize: '0.92rem', marginBottom: '0.45rem' }}>Features &amp; Scope</h4>
                <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {selectedProject.features.map((f) => (
                    <li key={f} style={{ marginBottom: '0.28rem' }}>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.scopeNote && (
                <div
                  style={{
                    padding: '0.8rem 1rem',
                    borderRadius: '0.65rem',
                    background: 'var(--accent-neon-soft)',
                    border: '1px solid var(--accent-neon-border)',
                    fontSize: '0.86rem',
                    color: 'var(--text-main)',
                  }}
                >
                  {selectedProject.scopeNote}
                </div>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {selectedProject.techStack.map((t) => (
                  <span key={t} className="badge badge-dev font-mono">
                    {t}
                  </span>
                ))}
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedProject(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Database, Globe, Layers, Server } from 'lucide-react';
import { FULLSTACK_ARCHITECTURE } from '../data/portfolioData';

const FullStackStudio3D = lazy(() => import('./FullStackStudio3D'));

const LAYER_ICONS = {
  Frontend: Globe,
  Backend: Server,
  Database: Database,
  Application: Layers,
};

export default function FullStackSection() {
  return (
    <section id="fullstack" className="section cyber-grid-bg">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">03 / FULL STACK ARCHITECTURE</span>
          <h2 className="section-title">BUILDING THE DIGITAL WORLD</h2>
          <p className="section-subtitle">
            End-to-end engineering workflow connecting responsive browser interfaces, Node.js &amp; Express APIs, structured databases, and live web applications.
          </p>
        </motion.div>

        <div className="about-layout" style={{ alignItems: 'center' }}>
          {/* Left: 3D Full Stack Architecture Canvas */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div className="studio-3d-stage">
              <Suspense
                fallback={
                  <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
                    <Cpu size={44} color="#00FF88" />
                  </div>
                }
              >
                <FullStackStudio3D />
              </Suspense>

              <div
                className="font-mono"
                style={{
                  position: 'absolute',
                  bottom: '0.9rem',
                  left: '1rem',
                  right: '1rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  pointerEvents: 'none',
                }}
              >
                <span
                  className="hero-stage-pill"
                  style={{
                    fontSize: '0.68rem',
                    color: 'var(--accent-silver)',
                    padding: '0.28rem 0.65rem',
                    borderRadius: '999px',
                    background: 'rgba(3, 7, 5, 0.78)',
                    border: '1px solid rgba(0, 255, 136, 0.25)',
                  }}
                >
                  FRONTEND → BACKEND → DATABASE → APP
                </span>
                <span
                  className="hero-stage-pill"
                  style={{
                    fontSize: '0.68rem',
                    color: 'var(--accent-neon)',
                    padding: '0.28rem 0.65rem',
                    borderRadius: '999px',
                    background: 'rgba(3, 7, 5, 0.78)',
                    border: '1px solid rgba(0, 255, 136, 0.25)',
                  }}
                >
                  STUDIO_3D // INTERACTIVE
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: 4-Stage Architecture Pipeline Cards */}
          <motion.div
            className="pipeline-steps-grid"
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            {FULLSTACK_ARCHITECTURE.map((stage, idx) => {
              const Icon = LAYER_ICONS[stage.layer] || Layers;
              const isPrimary = idx % 2 === 0;
              return (
                <div
                  key={stage.step}
                  className={`glass-card ${isPrimary ? 'card-sec' : 'card-dev'}`}
                  style={{
                    padding: '1.15rem',
                    borderTop: `2px solid ${isPrimary ? 'var(--accent-neon)' : 'var(--accent-silver)'}`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '0.65rem',
                      }}
                    >
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.72rem',
                          color: 'var(--accent-neon)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                        }}
                      >
                        <Icon size={15} />
                        {stage.step} // {stage.layer}
                      </span>
                      {idx < FULLSTACK_ARCHITECTURE.length - 1 && (
                        <ArrowRight size={14} color="var(--text-muted)" />
                      )}
                    </div>

                    <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                      {stage.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {stage.description}
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {stage.tech.map((t) => (
                      <span key={t} className="badge badge-silver font-mono" style={{ fontSize: '0.69rem' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

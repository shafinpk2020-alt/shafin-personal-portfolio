import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, GraduationCap, MapPin, Shield, ShieldCheck, User } from 'lucide-react';
import { ABOUT_CONTENT, PORTFOLIO_STATS, PROFILE } from '../data/portfolioData';
import TiltCard from './TiltCard';

const AboutVisual3D = lazy(() => import('./AboutVisual3D'));

export default function About() {
  const { educationSummary } = PROFILE;

  const infoItems = [
    { icon: User, label: 'Name', value: educationSummary.name, accent: 'dev' },
    { icon: GraduationCap, label: 'Education', value: educationSummary.education, accent: 'dev' },
    { icon: ShieldCheck, label: 'College', value: educationSummary.college, accent: 'sec' },
    { icon: MapPin, label: 'Location', value: educationSummary.location, accent: 'sec' },
    { icon: Calendar, label: 'Expected Graduation', value: educationSummary.expectedGraduation, accent: 'hybrid' },
    { icon: Award, label: 'Current SGPA', value: educationSummary.currentSGPA, accent: 'hybrid' },
  ];

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">01 / {ABOUT_CONTENT.eyebrow}</span>
          <h2 className="section-title">{ABOUT_CONTENT.heading}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.75rem' }}>
            {ABOUT_CONTENT.highlights.map((item) => (
              <span key={item} className="badge badge-sec font-mono" style={{ fontSize: '0.74rem' }}>
                <CheckCircle2 size={12} />
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="about-layout">
          {/* Left: Narrative + Verified Academic Profile */}
          <motion.div
            style={{ display: 'grid', gap: '1.25rem' }}
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div className="glass-card card-pad">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                  <p
                    key={idx}
                    style={{
                      margin: 0,
                      color: idx === 0 ? 'var(--text-main)' : 'var(--text-secondary)',
                      fontWeight: idx === 0 ? 500 : 400,
                      fontSize: '0.99rem',
                      lineHeight: 1.72,
                    }}
                  >
                    {text}
                  </p>
                ))}
              </div>
            </div>

            <div className="glass-card about-matrix">
              {infoItems.map((item) => {
                const Icon = item.icon;
                const color =
                  item.accent === 'dev'
                    ? 'var(--accent-emerald)'
                    : item.accent === 'sec'
                    ? 'var(--accent-neon)'
                    : 'var(--accent-lime)';
                const soft =
                  item.accent === 'dev'
                    ? 'var(--accent-emerald-soft)'
                    : item.accent === 'sec'
                    ? 'var(--accent-neon-soft)'
                    : 'var(--accent-lime-soft)';

                return (
                  <div
                    key={item.label}
                    style={{
                      padding: '0.85rem',
                      borderRadius: '0.75rem',
                      background: 'var(--bg-inset)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.7rem',
                    }}
                  >
                    <span
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: '0.52rem',
                        display: 'grid',
                        placeItems: 'center',
                        background: soft,
                        color,
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={16} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '0.7rem',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          marginBottom: '0.18rem',
                        }}
                      >
                        {item.label}
                      </div>
                      <div
                        className="break-anywhere"
                        style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}
                      >
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Subtle 3D Visual Element */}
          <motion.div
            className="glass-card card-sec"
            style={{
              padding: '1.35rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '340px',
            }}
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                paddingBottom: '0.8rem',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-neon)' }}>
                SECURITY_CORE // 3D NODE
              </span>
              <span className="badge badge-hybrid font-mono" style={{ fontSize: '0.7rem' }}>
                CONTINUOUS LEARNING
              </span>
            </div>

            <div style={{ flex: 1, minHeight: '240px', width: '100%' }}>
              <Suspense
                fallback={
                  <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
                    <Shield size={36} color="#00FF88" />
                  </div>
                }
              >
                <AboutVisual3D />
              </Suspense>
            </div>

            <div
              style={{
                paddingTop: '0.85rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.5rem',
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span>Full Stack Web Engineering</span>
              <span className="font-mono" style={{ color: 'var(--accent-neon)' }}>
                + Defensive Security
              </span>
            </div>
          </motion.div>
        </div>

        {/* Floating 3D Statistics Cards (Genuine Verified Profile Numbers) */}
        <div className="grid-4" style={{ marginTop: '1.75rem' }}>
          {PORTFOLIO_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <TiltCard maxTilt={5}>
                <div
                  className="glass-card card-sec"
                  style={{
                    padding: '1.15rem 1.25rem',
                    borderTop: '2px solid var(--accent-neon)',
                    height: '100%',
                  }}
                >
                  <div
                    className="font-mono text-gradient-fusion"
                    style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', fontWeight: 800, lineHeight: 1.1 }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', marginTop: '0.35rem' }}>
                    {stat.label}
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    {stat.detail}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

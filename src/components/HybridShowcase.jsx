import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, ShieldCheck } from 'lucide-react';
import { HYBRID_SHOWCASE } from '../data/portfolioData';

export default function HybridShowcase() {
  return (
    <section className="section section-alt cyber-grid-bg" aria-labelledby="hybrid-heading">
      <div className="container">
        <motion.div
          style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem' }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">OBSIDIAN CYBER ARCHITECTURE</span>
          <h2 id="hybrid-heading" className="section-title">
            {HYBRID_SHOWCASE.heading}
          </h2>
          <p className="section-subtitle">
            Combining modern application engineering with security-conscious design and foundational monitoring.
          </p>
        </motion.div>

        <motion.div
          className="glass-card fusion-outer-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="fusion-split-layout">
            {/* LEFT: Web Development */}
            <div
              className="glass-card card-dev fusion-domain-card"
              style={{ borderLeft: '3px solid var(--accent-emerald)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.1rem' }}>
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
                  <Code2 size={20} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-emerald)' }}>
                    DEVELOP DOMAIN
                  </span>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700 }}>{HYBRID_SHOWCASE.leftTitle}</h3>
                </div>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.65rem' }}>
                {HYBRID_SHOWCASE.leftItems.map((item) => (
                  <li key={item} className="fusion-list-item">
                    <span>{item}</span>
                    <span
                      className="fusion-list-dot"
                      style={{ background: 'var(--accent-emerald)' }}
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* CENTER: Animated Emerald SVG Connectors + Core Badge */}
            <div className="fusion-center-bridge">
              <svg
                className="fusion-svg-desktop"
                viewBox="0 0 220 220"
                style={{ width: '100%', maxWidth: '220px', height: 'auto' }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="fusionGradLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00C978" />
                    <stop offset="100%" stopColor="#00FF88" />
                  </linearGradient>
                  <linearGradient id="fusionGradRight" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00FF88" />
                    <stop offset="100%" stopColor="#A3FF12" />
                  </linearGradient>
                </defs>

                <path d="M0 40 C55 40, 60 110, 110 110" fill="none" stroke="url(#fusionGradLeft)" strokeWidth="2" className="flow-line" />
                <path d="M0 90 C50 90, 65 110, 110 110" fill="none" stroke="url(#fusionGradLeft)" strokeWidth="2" className="flow-line" />
                <path d="M0 140 C50 140, 65 110, 110 110" fill="none" stroke="url(#fusionGradLeft)" strokeWidth="2" className="flow-line" />
                <path d="M0 185 C55 185, 60 110, 110 110" fill="none" stroke="url(#fusionGradLeft)" strokeWidth="2" className="flow-line" />

                <path d="M110 110 C160 110, 165 40, 220 40" fill="none" stroke="url(#fusionGradRight)" strokeWidth="2" className="flow-line" />
                <path d="M110 110 C155 110, 170 90, 220 90" fill="none" stroke="url(#fusionGradRight)" strokeWidth="2" className="flow-line" />
                <path d="M110 110 C155 110, 170 140, 220 140" fill="none" stroke="url(#fusionGradRight)" strokeWidth="2" className="flow-line" />
                <path d="M110 110 C160 110, 165 185, 220 185" fill="none" stroke="url(#fusionGradRight)" strokeWidth="2" className="flow-line" />

                <circle cx="110" cy="110" r="34" fill="var(--bg-card-solid)" stroke="var(--accent-neon)" strokeWidth="2" />
              </svg>

              <div className="fusion-core-pill">
                <Cpu size={20} color="var(--accent-neon)" />
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: 'var(--text-main)',
                    textAlign: 'center',
                  }}
                >
                  {HYBRID_SHOWCASE.centerBadge}
                </div>
              </div>
            </div>

            {/* RIGHT: Cybersecurity */}
            <div
              className="glass-card card-sec fusion-domain-card"
              style={{ borderRight: '3px solid var(--accent-neon)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.1rem' }}>
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '0.6rem',
                    display: 'grid',
                    placeItems: 'center',
                    background: 'var(--accent-neon-soft)',
                    color: 'var(--accent-neon)',
                    flexShrink: 0,
                  }}
                >
                  <ShieldCheck size={20} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-neon)' }}>
                    SECURE DOMAIN
                  </span>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700 }}>{HYBRID_SHOWCASE.rightTitle}</h3>
                </div>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.65rem' }}>
                {HYBRID_SHOWCASE.rightItems.map((item) => (
                  <li key={item} className="fusion-list-item">
                    <span
                      className="fusion-list-dot"
                      style={{ background: 'var(--accent-neon)' }}
                      aria-hidden="true"
                    />
                    <span style={{ textAlign: 'right' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

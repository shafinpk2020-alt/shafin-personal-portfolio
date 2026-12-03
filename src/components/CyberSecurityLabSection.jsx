import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Bug,
  GitBranch,
  Globe,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { CYBER_RADAR_CATEGORIES, SECURITY_ECOSYSTEM } from '../data/portfolioData';
import InteractiveTerminal from './InteractiveTerminal';
import TiltCard from './TiltCard';

const CyberSecurityLab3D = lazy(() => import('./CyberSecurityLab3D'));

const TOOL_ICONS = {
  'kali-linux': ShieldCheck,
  nmap: Radar,
  wireshark: Activity,
  'burp-suite': Globe,
  metasploit: Bug,
  'owasp-zap': ShieldAlert,
  'linux-terminal': Terminal,
  'git-github': GitBranch,
};

export default function CyberSecurityLabSection() {
  const [selectedRadarId, setSelectedRadarId] = useState(CYBER_RADAR_CATEGORIES[3].id);
  const [toolFilter, setToolFilter] = useState('all');

  const activeCategory =
    CYBER_RADAR_CATEGORIES.find((c) => c.id === selectedRadarId) || CYBER_RADAR_CATEGORIES[0];

  const tools = SECURITY_ECOSYSTEM.filter((tool) => {
    if (toolFilter === 'verified') return tool.status === 'Verified Project Tool';
    if (toolFilter === 'lab') return tool.status === 'Lab / Learning Exploration';
    return true;
  });

  return (
    <section id="cyber-lab" className="section cyber-grid-bg">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">03 / THE CYBER SECURITY LAB</span>
          <h2 className="section-title">THE CYBER SECURITY LAB &amp; 3D RADAR</h2>
          <p className="section-subtitle">
            Interactive 3D cybersecurity operations environment visualizing my defensive learning domains, security monitoring architecture, and lab exploration tools.
          </p>
        </motion.div>

        {/* Top Row: 3D Cybersecurity Radar + Lab HUD */}
        <div className="about-layout" style={{ alignItems: 'stretch', marginBottom: '2.75rem' }}>
          <div className="hero-3d-stage" style={{ minHeight: '320px', height: 'clamp(330px, 46vw, 490px)' }}>
            <Suspense
              fallback={
                <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
                  <Radar size={44} color="#00FF88" />
                </div>
              }
            >
              <CyberSecurityLab3D
                categories={CYBER_RADAR_CATEGORIES}
                selectedCategoryId={selectedRadarId}
                onSelectCategory={setSelectedRadarId}
              />
            </Suspense>

            <div
              className="font-mono hero-stage-pill"
              style={{
                position: 'absolute',
                top: '0.9rem',
                left: '0.9rem',
                padding: '0.32rem 0.72rem',
                borderRadius: '999px',
                background: 'rgba(3, 7, 5, 0.84)',
                border: '1px solid rgba(0, 255, 136, 0.28)',
                fontSize: '0.7rem',
                color: 'var(--accent-neon)',
                pointerEvents: 'none',
              }}
            >
              3D CYBERSECURITY RADAR // PORTFOLIO VISUALIZATION
            </div>

            <div
              className="font-mono hero-stage-pill"
              style={{
                position: 'absolute',
                bottom: '0.9rem',
                left: '0.9rem',
                padding: '0.28rem 0.65rem',
                borderRadius: '999px',
                background: 'rgba(3, 7, 5, 0.82)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.67rem',
                color: 'var(--text-secondary)',
                pointerEvents: 'none',
              }}
            >
              CLICK RADAR NODES OR SELECT CATEGORY →
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'space-between' }}>
            <div className="glass-card card-pad card-sec" style={{ borderTop: '3px solid var(--accent-neon)' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.75rem',
                }}
              >
                <span className="badge badge-sec font-mono" style={{ fontSize: '0.72rem' }}>
                  <Radar size={13} />
                  RADAR DOMAIN
                </span>
                <span className="badge badge-silver font-mono" style={{ fontSize: '0.72rem' }}>
                  {activeCategory.status}
                </span>
              </div>

              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.55rem' }}>
                {activeCategory.label}
              </h3>

              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                {activeCategory.focus}
              </p>
            </div>

            <div className="glass-card" style={{ padding: '1.1rem' }}>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-neon)', marginBottom: '0.75rem' }}>
                RADAR CATEGORY MARKERS (6)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '0.55rem' }}>
                {CYBER_RADAR_CATEGORIES.map((cat) => {
                  const active = cat.id === selectedRadarId;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedRadarId(cat.id)}
                      className="skill-pill"
                      style={{
                        justifyContent: 'flex-start',
                        borderColor: active ? 'var(--accent-neon)' : 'var(--border-subtle)',
                        background: active ? 'var(--accent-neon-soft)' : 'var(--bg-inset)',
                        color: active ? 'var(--accent-neon)' : 'var(--text-main)',
                      }}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: 99,
                          background: active ? 'var(--accent-lime)' : 'var(--accent-emerald)',
                          flexShrink: 0,
                        }}
                      />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Ethical Hacking & Security Ecosystem Tool Cards */}
        <div id="ecosystem" className="section-header-row" style={{ marginBottom: '1.5rem' }}>
          <div>
            <span className="section-eyebrow">ETHICAL HACKING &amp; SECURITY ECOSYSTEM</span>
            <h3 style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', fontWeight: 800 }}>
              Security Lab Tools &amp; Source Control
            </h3>
          </div>

          <div role="group" aria-label="Filter security ecosystem tools" className="filter-bar">
            {[
              { key: 'all', label: `All (${SECURITY_ECOSYSTEM.length})` },
              { key: 'lab', label: 'Lab Exploration' },
              { key: 'verified', label: 'Verified Project Tool' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setToolFilter(tab.key)}
                className={`filter-tab${toolFilter === tab.key ? ' is-active-sec' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-4">
          {tools.map((tool, idx) => {
            const Icon = TOOL_ICONS[tool.id] || ShieldCheck;
            const isVerified = tool.status === 'Verified Project Tool';
            const accent = isVerified ? 'var(--accent-lime)' : 'var(--accent-neon)';

            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
              >
                <TiltCard maxTilt={5}>
                  <article
                    className={`glass-card ${isVerified ? 'card-hybrid' : 'card-sec'}`}
                    style={{
                      height: '100%',
                      padding: '1.2rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      borderTop: `2px solid ${accent}`,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '0.85rem',
                        }}
                      >
                        <div
                          style={{
                            width: 42,
                            height: 42,
                            borderRadius: '0.75rem',
                            display: 'grid',
                            placeItems: 'center',
                            background: isVerified ? 'var(--accent-lime-soft)' : 'var(--accent-neon-soft)',
                            border: `1px solid ${isVerified ? 'var(--accent-lime-border)' : 'var(--accent-neon-border)'}`,
                            color: accent,
                          }}
                        >
                          <Icon size={20} />
                        </div>
                        <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-silver)' }}>
                          {tool.code}
                        </span>
                      </div>

                      <h4 style={{ fontSize: '1.04rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                        {tool.name}
                      </h4>
                      <p style={{ margin: '0 0 0.85rem', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                        {tool.description}
                      </p>
                    </div>

                    <div style={{ paddingTop: '0.65rem', borderTop: '1px solid var(--border-subtle)' }}>
                      <span
                        className={`badge ${isVerified ? 'badge-hybrid' : 'badge-sec'} font-mono`}
                        style={{ fontSize: '0.67rem' }}
                      >
                        {tool.status}
                      </span>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Portfolio Navigation Terminal */}
        <InteractiveTerminal />
      </div>
    </section>
  );
}

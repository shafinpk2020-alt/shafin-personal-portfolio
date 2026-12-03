import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Code2, Database, Layers, Server, Shield, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import TiltCard from './TiltCard';

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  programming: Terminal,
  databases: Database,
  cybersecurity: Shield,
  other: Layers,
};

function CategoryAnalyticsRadar({ categories }) {
  const maxItems = Math.max(...categories.map((c) => c.items.length), 1);
  const cx = 140;
  const cy = 135;
  const maxR = 88;
  const count = categories.length;

  const polygonPoints = categories
    .map((cat, idx) => {
      const ang = (idx / count) * Math.PI * 2 - Math.PI / 2;
      const r = (cat.items.length / maxItems) * maxR;
      return `${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      viewBox="0 0 280 270"
      style={{ width: '100%', maxWidth: '280px', height: 'auto', marginInline: 'auto', display: 'block' }}
      role="img"
      aria-label="Category-wise verified technology count radar chart"
    >
      {[0.33, 0.66, 1].map((scale) => (
        <circle
          key={scale}
          cx={cx}
          cy={cy}
          r={maxR * scale}
          fill="none"
          stroke="rgba(0, 255, 136, 0.16)"
          strokeDasharray="4 4"
        />
      ))}

      {categories.map((cat, idx) => {
        const ang = (idx / count) * Math.PI * 2 - Math.PI / 2;
        const x2 = cx + Math.cos(ang) * maxR;
        const y2 = cy + Math.sin(ang) * maxR;
        const lx = cx + Math.cos(ang) * (maxR + 24);
        const ly = cy + Math.sin(ang) * (maxR + 18);
        return (
          <g key={cat.id}>
            <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="rgba(196, 209, 200, 0.16)" />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--text-secondary)"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {cat.name} ({cat.items.length})
            </text>
          </g>
        );
      })}

      <polygon
        points={polygonPoints}
        fill="rgba(0, 255, 136, 0.18)"
        stroke="#00FF88"
        strokeWidth="2"
      />

      {categories.map((cat, idx) => {
        const ang = (idx / count) * Math.PI * 2 - Math.PI / 2;
        const r = (cat.items.length / maxItems) * maxR;
        return (
          <circle
            key={cat.id}
            cx={cx + Math.cos(ang) * r}
            cy={cy + Math.sin(ang) * r}
            r="4"
            fill="#A3FF12"
          />
        );
      })}
    </svg>
  );
}

export default function Skills() {
  const [originFilter, setOriginFilter] = useState('all'); // 'all' | 'project' | 'known'
  const [selectedSkill, setSelectedSkill] = useState(null);

  const totalSkills = SKILL_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);
  const projectAppliedCount = SKILL_CATEGORIES.reduce(
    (acc, c) => acc + c.items.filter((i) => i.origin === 'project').length,
    0
  );

  return (
    <section id="skills" className="section">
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
            <span className="section-eyebrow">05 / SKILLS ANALYTICS &amp; STACK</span>
            <h2 className="section-title">Skills Dashboard &amp; Verified Coverage</h2>
            <p className="section-subtitle">
              Category-wise distribution of verified skills—click any skill pill to inspect how it was applied, with honest project vs. foundational tags and zero invented percentages.
            </p>
          </motion.div>

          <div
            role="group"
            aria-label="Filter skills by experience origin"
            className="filter-bar"
          >
            {[
              { key: 'all', label: 'All Skills' },
              { key: 'project', label: 'Applied in Projects' },
              { key: 'known', label: 'Foundational / Core' },
            ].map((tab) => {
              const active = originFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setOriginFilter(tab.key)}
                  className={`filter-tab${active ? ' is-active-sec' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Analytics Overview Row */}
        <div className="about-layout" style={{ marginBottom: '1.75rem', alignItems: 'center' }}>
          <div className="glass-card card-pad card-sec">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.85rem' }}>
              <BarChart3 size={18} color="var(--accent-neon)" />
              <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--accent-neon)' }}>
                CATEGORY BREADTH RADAR (VERIFIED ITEM COUNTS)
              </span>
            </div>
            <CategoryAnalyticsRadar categories={SKILL_CATEGORIES} />
          </div>

          <div className="glass-card card-pad" style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div
                style={{
                  flex: '1 1 160px',
                  padding: '0.85rem',
                  borderRadius: '0.75rem',
                  background: 'var(--bg-inset)',
                  border: '1px solid var(--accent-neon-border)',
                }}
              >
                <div className="font-mono" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-neon)' }}>
                  {projectAppliedCount}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Applied directly in projects
                </div>
              </div>
              <div
                style={{
                  flex: '1 1 160px',
                  padding: '0.85rem',
                  borderRadius: '0.75rem',
                  background: 'var(--bg-inset)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="font-mono" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-silver)' }}>
                  {totalSkills - projectAppliedCount}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Foundational &amp; coursework
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '0.9rem 1rem',
                borderRadius: '0.8rem',
                background: 'var(--bg-inset)',
                border: '1px solid var(--border-subtle)',
                minHeight: '86px',
              }}
            >
              <div className="font-mono" style={{ fontSize: '0.71rem', color: 'var(--accent-lime)', marginBottom: '0.35rem' }}>
                {selectedSkill ? `SKILL DETAILS // ${selectedSkill.name.toUpperCase()}` : 'EXPANDABLE SKILL INSPECTOR'}
              </div>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {selectedSkill
                  ? `${selectedSkill.summary} (${selectedSkill.origin === 'project' ? 'Applied in Projects' : 'Foundational / Core'})`
                  : 'Click any skill badge below to inspect its verified project or certification context.'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const visibleItems = category.items.filter(
              (item) => originFilter === 'all' || item.origin === originFilter
            );
            if (visibleItems.length === 0) return null;

            const isSec = category.accent === 'sec';
            const isHybrid = category.accent === 'hybrid';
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
                key={category.id}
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
                      borderTop: `2px solid ${accentColor}`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.65rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span
                          className="float-slow"
                          style={{
                            width: 42,
                            height: 42,
                            borderRadius: '0.7rem',
                            display: 'grid',
                            placeItems: 'center',
                            background: softBg,
                            color: accentColor,
                            border: `1px solid ${borderCol}`,
                            boxShadow: '0 0 20px rgba(0, 255, 136, 0.12)',
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={20} />
                        </span>
                        <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{category.name}</h3>
                      </div>
                      <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {visibleItems.length} items
                      </span>
                    </div>

                    <p style={{ margin: '0 0 1.15rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {category.description}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.52rem' }}>
                      {visibleItems.map((item) => {
                        const isProject = item.origin === 'project';
                        const isSelected = selectedSkill?.name === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => setSelectedSkill(item)}
                            className="skill-pill"
                            style={{
                              border: `1px solid ${
                                isSelected ? 'var(--accent-neon)' : isProject ? borderCol : 'var(--border-subtle)'
                              }`,
                              background: isSelected ? 'var(--accent-neon-soft)' : 'var(--bg-inset)',
                              color: 'var(--text-main)',
                            }}
                          >
                            <span
                              style={{
                                width: 7,
                                height: 7,
                                borderRadius: 99,
                                background: isProject ? accentColor : 'var(--text-muted)',
                                flexShrink: 0,
                              }}
                              aria-hidden="true"
                            />
                            <span>{item.name}</span>
                            <span
                              className="font-mono"
                              style={{
                                fontSize: '0.66rem',
                                color: isProject ? accentColor : 'var(--text-muted)',
                              }}
                            >
                              {isProject ? 'Project' : 'Core'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

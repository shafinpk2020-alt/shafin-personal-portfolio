import React, { useState } from 'react';
import {
  Activity,
  Code2,
  Database,
  Layers,
  Lock,
  Server,
  Shield,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_DOMAINS } from '../data/portfolioData';

const CATEGORY_ICONS = {
  'Programming Languages': Terminal,
  'Frontend Development': Code2,
  'Backend Development': Server,
  'Database Management': Database,
  'Development Tools': Wrench,
  'Additional Knowledge': Layers,
  'Security Monitoring & Operations': Activity,
  'Core Security Knowledge': Shield,
};

export default function Skills() {
  const [originFilter, setOriginFilter] = useState('all'); // 'all' | 'project' | 'known'

  const renderDomainCard = (domain) => {
    const isDev = domain.accent === 'dev';
    const accentColor = isDev ? 'var(--accent-dev)' : 'var(--accent-sec)';
    const softBg = isDev ? 'var(--accent-dev-soft)' : 'var(--accent-sec-soft)';
    const borderCol = isDev ? 'var(--accent-dev-border)' : 'var(--accent-sec-border)';

    return (
      <div
        key={domain.id}
        className={`glass-card card-pad ${isDev ? 'card-dev' : 'card-sec'}`}
        style={{
          borderTop: `3px solid ${accentColor}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: '0.65rem',
              display: 'grid',
              placeItems: 'center',
              background: softBg,
              color: accentColor,
              border: `1px solid ${borderCol}`,
              flexShrink: 0,
            }}
          >
            {isDev ? <Layers size={20} /> : <Shield size={20} />}
          </span>
          <div style={{ minWidth: 0 }}>
            <span className="font-mono" style={{ fontSize: '0.74rem', color: accentColor, fontWeight: 600 }}>
              {domain.title}
            </span>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{domain.shortTitle}</h3>
          </div>
        </div>

        <p style={{ margin: '0 0 1.35rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
          {domain.subtitle}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {domain.categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.name] || Code2;
            const visibleItems = cat.items.filter(
              (item) => originFilter === 'all' || item.origin === originFilter
            );
            if (visibleItems.length === 0) return null;

            return (
              <div key={cat.name} className="skills-category-box">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.75rem',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: 'var(--text-main)',
                  }}
                >
                  <Icon size={15} color={accentColor} style={{ flexShrink: 0 }} />
                  <span>{cat.name}</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {visibleItems.map((item) => {
                    const isProject = item.origin === 'project';
                    return (
                      <div
                        key={item.name}
                        className="skill-pill"
                        style={{
                          border: `1px solid ${isProject ? borderCol : 'var(--border-subtle)'}`,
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
                            fontSize: '0.67rem',
                            color: isProject ? accentColor : 'var(--text-muted)',
                          }}
                        >
                          {isProject ? 'Project' : 'Core'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">02 / TECHNICAL SKILLS</span>
            <h2 className="section-title">Two Connected Technical Domains</h2>
            <p className="section-subtitle">
              Clearly distinguishing technologies applied directly in projects from foundational concepts and coursework.
            </p>
          </div>

          {/* Honest Filter Toggle */}
          <div
            role="group"
            aria-label="Filter skills by experience origin"
            className="filter-bar"
          >
            {[
              { key: 'all', label: 'All Skills' },
              { key: 'project', label: 'Used in Projects' },
              { key: 'known', label: 'Foundational / Core' },
            ].map((tab) => {
              const active = originFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setOriginFilter(tab.key)}
                  className={`filter-tab${active ? ' is-active-dev' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1.25rem',
            marginBottom: '1.75rem',
            fontSize: '0.84rem',
            color: 'var(--text-secondary)',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--accent-dev)' }} />
            <span>
              <strong>Project</strong> — Applied directly in academic or personal projects
            </span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--text-muted)' }} />
            <span>
              <strong>Core</strong> — Additional technologies &amp; cybersecurity concepts studied
            </span>
          </div>
        </div>

        <div className="grid-2">
          {renderDomainCard(SKILL_DOMAINS.development)}
          {renderDomainCard(SKILL_DOMAINS.cybersecurity)}
        </div>
      </div>
    </section>
  );
}

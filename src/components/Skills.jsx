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
        className={`glass-card ${isDev ? 'card-dev' : 'card-sec'}`}
        style={{
          padding: '1.65rem',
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
            }}
          >
            {isDev ? <Layers size={20} /> : <Shield size={20} />}
          </span>
          <div>
            <span className="font-mono" style={{ fontSize: '0.74rem', color: accentColor, fontWeight: 600 }}>
              {domain.title}
            </span>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{domain.shortTitle}</h3>
          </div>
        </div>

        <p style={{ margin: '0 0 1.35rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
          {domain.subtitle}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {domain.categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.name] || Code2;
            const visibleItems = cat.items.filter(
              (item) => originFilter === 'all' || item.origin === originFilter
            );
            if (visibleItems.length === 0) return null;

            return (
              <div
                key={cat.name}
                style={{
                  padding: '1rem',
                  borderRadius: '0.8rem',
                  background: 'var(--bg-inset)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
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
                  <Icon size={15} color={accentColor} />
                  <span>{cat.name}</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {visibleItems.map((item) => {
                    const isProject = item.origin === 'project';
                    return (
                      <div
                        key={item.name}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          padding: '0.42rem 0.72rem',
                          borderRadius: '0.55rem',
                          background: 'var(--bg-card)',
                          border: `1px solid ${isProject ? borderCol : 'var(--border-subtle)'}`,
                          fontSize: '0.85rem',
                          fontWeight: 500,
                        }}
                      >
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: 99,
                            background: isProject ? accentColor : 'var(--text-muted)',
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
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.25rem',
            marginBottom: '2.5rem',
          }}
        >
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
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              gap: '0.4rem',
              padding: '0.35rem',
              borderRadius: '0.75rem',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
            }}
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
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: '0.52rem',
                    border: 'none',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    background: active ? 'var(--accent-dev-soft)' : 'transparent',
                    color: active ? 'var(--accent-dev)' : 'var(--text-secondary)',
                    transition: 'background-color 0.2s ease, color 0.2s ease',
                  }}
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

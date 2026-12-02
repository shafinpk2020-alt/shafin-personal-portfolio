import React from 'react';
import { Award, Calendar, GraduationCap, MapPin, ShieldCheck, User } from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';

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
        <div className="section-header">
          <span className="section-eyebrow">01 / {ABOUT_CONTENT.heading}</span>
          <h2 className="section-title">{ABOUT_CONTENT.subheading}</h2>
        </div>

        <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
          {/* Left: Narrative */}
          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  style={{
                    margin: 0,
                    color: idx === 0 ? 'var(--text-main)' : 'var(--text-secondary)',
                    fontWeight: idx === 0 ? 500 : 400,
                    fontSize: '1rem',
                    lineHeight: 1.72,
                  }}
                >
                  {text}
                </p>
              ))}
            </div>
          </div>

          {/* Right: Structured Profile Matrix */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.9rem' }}>
            <div
              className="glass-card"
              style={{
                padding: '1.5rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1rem',
              }}
            >
              {infoItems.map((item) => {
                const Icon = item.icon;
                const color =
                  item.accent === 'dev'
                    ? 'var(--accent-dev)'
                    : item.accent === 'sec'
                    ? 'var(--accent-sec)'
                    : 'var(--accent-highlight)';
                const soft =
                  item.accent === 'dev'
                    ? 'var(--accent-dev-soft)'
                    : item.accent === 'sec'
                    ? 'var(--accent-sec-soft)'
                    : 'var(--accent-highlight-soft)';

                return (
                  <div
                    key={item.label}
                    style={{
                      padding: '0.9rem',
                      borderRadius: '0.75rem',
                      background: 'var(--bg-inset)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem',
                    }}
                  >
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: '0.55rem',
                        display: 'grid',
                        placeItems: 'center',
                        background: soft,
                        color,
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={17} />
                    </span>
                    <div>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '0.72rem',
                          color: 'var(--text-muted)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          marginBottom: '0.2rem',
                        }}
                      >
                        {item.label}
                      </div>
                      <div style={{ fontSize: '0.93rem', fontWeight: 600, color: 'var(--text-main)' }}>
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

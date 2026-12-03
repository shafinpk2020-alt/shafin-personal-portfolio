import React from 'react';
import { motion } from 'framer-motion';
import { Check, Code2, Database, Globe, ShieldCheck, Terminal } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import TiltCard from './TiltCard';

const SERVICE_ICONS = {
  'web-dev': Globe,
  'full-stack': Code2,
  'python-dev': Terminal,
  'cyber-fundamentals': ShieldCheck,
  'database-solutions': Database,
};

export default function Services() {
  return (
    <section id="services" className="section cyber-grid-bg">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">07 / CAPABILITIES</span>
          <h2 className="section-title">Technical Capabilities &amp; Focus</h2>
          <p className="section-subtitle">
            Practical technical capabilities offered at a student &amp; entry-level engineering scope across web development, Python, databases, and foundational security.
          </p>
        </motion.div>

        <div className="grid-3">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] || Code2;
            const isSec = service.accent === 'sec';
            const isHybrid = service.accent === 'hybrid';
            const cardClass = isSec ? 'card-sec' : isHybrid ? 'card-hybrid' : 'card-dev';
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

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <TiltCard maxTilt={4}>
                  <article
                    className={`glass-card card-pad ${cardClass}`}
                    style={{
                      height: '100%',
                      borderTop: `2px solid ${accentColor}`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: '1.1rem',
                      }}
                    >
                      <span
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: '0.65rem',
                          display: 'grid',
                          placeItems: 'center',
                          background: softBg,
                          color: accentColor,
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={20} />
                      </span>
                      <h3 style={{ fontSize: '0.96rem', fontWeight: 700, letterSpacing: '0.03em' }}>
                        {service.title}
                      </h3>
                    </div>

                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.6rem',
                      }}
                    >
                      {service.items.map((item) => (
                        <li
                          key={item}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.55rem',
                            fontSize: '0.91rem',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <Check
                            size={16}
                            color={accentColor}
                            style={{ marginTop: '0.2rem', flexShrink: 0 }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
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

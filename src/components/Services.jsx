import React from 'react';
import { Check, Code2, Database, Globe, ShieldCheck, Terminal } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import Heading3D from './Heading3D';
import TiltCard from './TiltCard';

const ICONS = {
  'web-dev': Globe,
  'full-stack': Code2,
  'python-dev': Terminal,
  'cyber-fundamentals': ShieldCheck,
  'database-solutions': Database,
};

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <Heading3D lead="Work I can take on at a student and entry-level scope.">What I can help with</Heading3D>
        <div className="service-grid">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id];
            return (
              <TiltCard key={service.id} maxTilt={8}>
                <article className="glass-card card-pad service-card">
                  <span className="icon-tile">
                    <Icon size={28} color="#7cc4ff" />
                  </span>
                  <h3>{service.title}</h3>
                  <ul className="feature-list">
                    {service.items.map((item) => (
                      <li key={item}>
                        <Check size={17} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

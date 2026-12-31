import React, { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Check, Code2, Database, Expand, LayoutDashboard, Lock, Mail, Radar, ShieldCheck, Webhook } from 'lucide-react';
import { SERVICES, SERVICE_TECH, SERVICE_TECH_CATEGORIES, SERVICE_TECH_LEVELS } from '../data/portfolioData';
import { revealOnce, useGsap } from '../lib/scroll';
import Heading3D from './Heading3D';
import Modal from './Modal';
import Tabs from './Tabs';
import TechIcon from './TechIcon';
import TiltCard from './TiltCard';

const ICONS = {
  'security-assessment': ShieldCheck,
  'full-stack': Code2,
  'soc-monitoring': Radar,
  'dashboard-ui': LayoutDashboard,
  'web-app-security': Lock,
  'api-integration': Webhook,
  'database-design': Database,
};

function FeatureList({ items }) {
  return (
    <ul className="feature-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={17} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ServiceTech({ names }) {
  const [category, setCategory] = useState('all');
  const count = (id) => names.filter((n) => SERVICE_TECH[n].category === id).length;
  const tabs = [
    { key: 'all', label: `All (${names.length})` },
    ...SERVICE_TECH_CATEGORIES.filter((c) => count(c.id)).map((c) => ({ key: c.id, label: `${c.label} (${count(c.id)})` })),
  ];
  const shown = names.filter((n) => category === 'all' || SERVICE_TECH[n].category === category);

  return (
    <>
      <Tabs items={tabs} value={category} onChange={setCategory} label="Technology category" />
      {SERVICE_TECH_LEVELS.map((level) => {
        const group = shown.filter((n) => SERVICE_TECH[n].level === level.id);
        if (!group.length) return null;
        return (
          <div key={level.id}>
            <h4>{level.label}</h4>
            <ul className="tech-row" aria-label={level.label}>
              {group.map((n) => (
                <li key={n}>
                  <TechIcon name={n} size={17} />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </>
  );
}

export default function Services() {
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  useGsap(ref, () => revealOnce('.tilt-card-wrap', { from: { y: 40 }, stagger: 0.08 }));

  return (
    <section ref={ref} id="services" className="section section-alt">
      <div className="container">
        <Heading3D lead="Work I can take on at a student and entry-level scope.">What I can help with</Heading3D>
        <div className="service-grid">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id];
            return (
              <TiltCard key={service.id} maxTilt={8}>
                <article className="glass-card card-pad service-card">
                  <span className="icon-tile">
                    <Icon size={28} color="var(--icon-line)" />
                  </span>
                  <h3>{service.title}</h3>
                  <FeatureList items={service.items} />
                  <div className="project-links">
                    <button type="button" className="btn btn-primary" onClick={() => setOpen(service)} aria-label={`Explore service: ${service.title}`}>
                      <Expand size={17} />
                      Explore service
                    </button>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <Modal key="service" labelledBy="service-modal-title" onClose={() => setOpen(null)} maxWidth="980px" closeLabel="Close service details" className="project-modal">
            <span className="card-sub">Service details</span>
            <h3 id="service-modal-title">{open.title}</h3>
            <p>{open.description}</p>
            <div className="modal-columns">
              <div>
                <h4>What I can do</h4>
                <FeatureList items={open.capabilities} />
              </div>
              <div>
                <h4>Where I&apos;ve applied it</h4>
                <ul className="module-list">
                  {open.appliedIn.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>
            </div>
            <h4>Technologies and tools</h4>
            <ServiceTech names={open.tech} />
            <div className="project-links" style={{ marginTop: '1.6rem' }}>
              <a href="#contact" className="btn btn-primary" onClick={() => setOpen(null)}>
                <Mail size={17} />
                Contact me
              </a>
              <button type="button" className="btn btn-outline" onClick={() => setOpen(null)}>
                Close
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}

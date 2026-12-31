import React, { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Code2, Database, LayoutDashboard, LockKeyhole, Mail, Radar, ShieldCheck, Webhook } from 'lucide-react';
import { SERVICES, SERVICE_TECH, SERVICE_TECH_CATEGORIES, SERVICE_TECH_LEVELS } from '../data/portfolioData';
import { gsap, revealOnce, useGsap } from '../lib/scroll';
import Heading3D from './Heading3D';
import Modal from './Modal';
import ServiceBackdrop from './ServiceBackdrop';
import Tabs from './Tabs';
import TechIcon from './TechIcon';
import TiltCard from './TiltCard';

/* The icon for each service, and four of its technologies that have a mark of their own. */
const LOOK = {
  'security-assessment': { Icon: ShieldCheck, tools: ['Kali Linux', 'Nmap', 'Wireshark', 'Burp Suite'] },
  'full-stack': { Icon: Code2, tools: ['React', 'JavaScript', 'Node.js', 'SQLite'] },
  'soc-monitoring': { Icon: Radar, tools: ['SIEM', 'Wireshark', 'Python', 'SQLite'] },
  'dashboard-ui': { Icon: LayoutDashboard, tools: ['React', 'Three.js', 'JavaScript', 'CSS3'] },
  'web-app-security': { Icon: LockKeyhole, tools: ['Burp Suite', 'OWASP ZAP', 'JWT', 'Node.js'] },
  'api-integration': { Icon: Webhook, tools: ['Node.js', 'Express.js', 'JWT', 'Postman'] },
  'database-design': { Icon: Database, tools: ['SQLite', 'MySQL', 'phpMyAdmin', 'XAMPP'] },
};

function ServiceIcon({ id }) {
  const { Icon } = LOOK[id];
  return (
    <span className="icon-tile service-icon" aria-hidden="true">
      <Icon size={30} strokeWidth={1.75} />
    </span>
  );
}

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
  useGsap(ref, () => {
    revealOnce('.tilt-card-wrap', { from: { y: 40 }, stagger: 0.08 });
    // Each card's artwork draws itself once, just after the card arrives.
    gsap.utils.toArray('.service-card').forEach((card) => {
      gsap.fromTo(
        card.querySelectorAll('.svc-line'),
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1,
          stagger: { amount: 0.35 },
          ease: 'power2.inOut',
          clearProps: 'strokeDasharray,strokeDashoffset',
          scrollTrigger: { trigger: card, start: 'top 85%', once: true },
        }
      );
    });
  });

  return (
    <section ref={ref} id="services" className="section section-alt">
      <div className="container">
        <Heading3D lead="Work I can take on at a student and entry-level scope.">What I can help with</Heading3D>
        <div className="service-grid">
          {SERVICES.map((service) => (
            <TiltCard key={service.id} maxTilt={5}>
              <article className="glass-card service-card" data-service={service.id}>
                <ServiceBackdrop id={service.id} />
                <ServiceIcon id={service.id} />
                <h3>{service.title}</h3>
                <FeatureList items={service.items} />
                <div className="service-foot">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setOpen(service)}
                    aria-haspopup="dialog"
                    aria-label={`Explore service: ${service.title}`}
                  >
                    Explore service
                    <ArrowRight size={17} className="btn-arrow" />
                  </button>
                  {/* A taste of the tools; the dialog lists them all by name. */}
                  <span className="service-tools" aria-hidden="true">
                    {LOOK[service.id].tools.map((name) => (
                      <TechIcon key={name} name={name} size={19} />
                    ))}
                  </span>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <Modal key="service" labelledBy="service-modal-title" onClose={() => setOpen(null)} maxWidth="980px" closeLabel="Close service details" className="project-modal">
            <div className="service-modal-head" data-service={open.id}>
              <ServiceIcon id={open.id} />
              <div>
                <span className="card-sub">Service details</span>
                <h3 id="service-modal-title">{open.title}</h3>
              </div>
            </div>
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

import React, { useMemo, useRef, useState } from 'react';
import { BrainCircuit, ChevronLeft, ChevronRight, Code2, ExternalLink, RotateCw, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { revealOnce, useGsap } from '../lib/scroll';
import Heading3D from './Heading3D';
import Scene from './Scene';
import SceneFallback from './SceneFallback';
import Tabs from './Tabs';

const loadCerts = () => import('../three/scenes/certs');

const FILTERS = [
  { key: 'all', label: `All (${CERTIFICATIONS.length})` },
  { key: 'sec', label: 'Cybersecurity' },
  { key: 'dev', label: 'Development' },
  { key: 'hybrid', label: 'AI & Privacy' },
];

const DOMAIN_ICON = { sec: ShieldCheck, dev: Code2, hybrid: BrainCircuit };

export default function Certifications() {
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(CERTIFICATIONS[0].id);
  const [flipped, setFlipped] = useState(false);

  const ref = useRef(null);
  useGsap(ref, () => revealOnce('.cert-list > li', { from: { y: 28 }, stagger: 0.05 }));

  const shown = useMemo(() => CERTIFICATIONS.filter((c) => filter === 'all' || c.domain === filter), [filter]);
  const cert = CERTIFICATIONS.find((c) => c.id === activeId);

  const select = (id) => {
    setActiveId(id);
    setFlipped(false);
  };
  const step = (dir) => {
    const at = shown.findIndex((c) => c.id === activeId);
    select(shown[(at + dir + shown.length) % shown.length].id);
  };
  const pickFilter = (key) => {
    setFilter(key);
    const next = CERTIFICATIONS.filter((c) => key === 'all' || c.domain === key);
    if (!next.some((c) => c.id === activeId)) select(next[0].id);
  };

  const sceneProps = {
    certs: CERTIFICATIONS,
    visibleIds: shown.map((c) => c.id),
    activeId,
    flipped,
    onSelect: select,
    onFlip: () => setFlipped((f) => !f),
    onStep: step,
  };

  return (
    <section ref={ref} id="certifications" className="section">
      <div className="container section-header-row">
        <Heading3D lead="Browse the set, then flip a card to read what the course covered.">Certifications</Heading3D>
        <Tabs items={FILTERS} value={filter} onChange={pickFilter} label="Filter certifications" />
      </div>

      <div className="stage always-dark stage-certs">
        <Scene
          className="stage-scene"
          load={loadCerts}
          props={sceneProps}
          label="3D certificate cards"
          fallback={<SceneFallback icons={['Google', 'Meta', 'Python', 'Network Security']} />}
        />
        <div className="container cert-detail">
          <div className="cert-controls">
            <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous certificate" disabled={shown.length < 2}>
              <ChevronLeft size={20} />
            </button>
            <button type="button" className="btn btn-primary needs-3d" onClick={() => setFlipped((f) => !f)} aria-pressed={flipped}>
              <RotateCw size={17} />
              {flipped ? 'Show front' : 'Flip card'}
            </button>
            <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next certificate" disabled={shown.length < 2}>
              <ChevronRight size={20} />
            </button>
          </div>
          <div aria-live="polite">
            <h3>{cert.title}</h3>
            <p className="panel-sub">
              {cert.issuer}. {cert.date ? `Completed ${cert.date}` : 'Completed, listed on my résumé'}
            </p>
            <p>{cert.details}</p>
          </div>
          {/* Appears for any certificate that has a `certificateUrl` in portfolioData.js. */}
          {cert.certificateUrl && (
            <a href={cert.certificateUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline cert-link">
              <ExternalLink size={16} />
              View certificate
            </a>
          )}
        </div>
      </div>

      <div className="container">
        <ul className="cert-list">
          {shown.map((c) => {
            const Icon = DOMAIN_ICON[c.domain];
            return (
              <li key={c.id}>
                <button type="button" aria-pressed={c.id === activeId} onClick={() => select(c.id)}>
                  <Icon size={20} aria-hidden="true" />
                  <strong>{c.title}</strong>
                  <span>
                    {c.issuer}
                    {c.date && `, ${c.date}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

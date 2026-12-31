import React, { useMemo, useRef, useState } from 'react';
import { CYBER_RADAR_CATEGORIES, SECURITY_ECOSYSTEM } from '../data/portfolioData';
import { revealOnce, useGsap } from '../lib/scroll';
import Heading3D from './Heading3D';
import InteractiveTerminal from './InteractiveTerminal';
import Scene from './Scene';
import SceneFallback from './SceneFallback';
import Tabs from './Tabs';
import TechIcon from './TechIcon';
import TiltCard from './TiltCard';

const loadSoc = () => import('../three/scenes/soc');
const STATUS = { verified: 'Verified Project Tool', lab: 'Lab / Learning Exploration' };

export default function CyberSecurityLabSection() {
  const [selectedId, setSelectedId] = useState('security-monitoring');
  const [toolFilter, setToolFilter] = useState('all');

  const ref = useRef(null);
  useGsap(ref, () => revealOnce('.grid-4 > .tilt-card-wrap', { from: { y: 36 }, stagger: 0.06 }));

  const category = CYBER_RADAR_CATEGORIES.find((c) => c.id === selectedId);
  const tools = SECURITY_ECOSYSTEM.filter((t) => toolFilter === 'all' || t.status === STATUS[toolFilter]);
  const sceneProps = useMemo(
    () => ({ categories: CYBER_RADAR_CATEGORIES, selectedCategoryId: selectedId, onSelectCategory: setSelectedId }),
    [selectedId]
  );

  return (
    <section ref={ref} id="cyber-lab" className="section">
      <div className="container">
        <Heading3D lead="An operations room for the security side of my work. Each beacon on the radar is an area I've studied or applied.">
          Inside the security lab
        </Heading3D>
      </div>

      <div className="stage always-dark stage-soc">
        <Scene
          className="stage-scene"
          load={loadSoc}
          props={sceneProps}
          label="3D security operations room with a radar table, rotating globe, server racks and monitoring panels"
          fallback={<SceneFallback icons={['Kali Linux', 'Wireshark', 'Network Security', 'SIEM']} />}
        />
        <div className="container stage-overlay">
          <article className="panel3d" aria-live="polite">
            <h3>{category.label}</h3>
            <span className="panel-sub">{category.status}</span>
            <p>{category.focus}</p>
          </article>
        </div>
        <div className="container stage-bar">
          <div className="object-tabs" role="group" aria-label="Radar categories">
            {CYBER_RADAR_CATEGORIES.map((cat) => (
              <button key={cat.id} type="button" aria-pressed={cat.id === selectedId} onClick={() => setSelectedId(cat.id)}>
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        <p className="container stage-note">The dashboards show sample data.</p>
      </div>

      <div className="container">
        <div id="ecosystem" className="section-header-row sub-section">
          <Heading3D as="h3" size="md">
            Lab tools and source control
          </Heading3D>
          <Tabs
            label="Filter security tools"
            value={toolFilter}
            onChange={setToolFilter}
            items={[
              { key: 'all', label: `All (${SECURITY_ECOSYSTEM.length})` },
              { key: 'lab', label: 'Lab exploration' },
              { key: 'verified', label: 'Used in projects' },
            ]}
          />
        </div>

        <div className="grid-4">
          {tools.map((tool) => (
            <TiltCard key={tool.id} maxTilt={9}>
              <article className="glass-card tool-card">
                <span className="icon-tile">
                  <TechIcon name={tool.name} size={30} />
                </span>
                <h4>{tool.name}</h4>
                <span className="card-sub">{tool.category}</span>
                <p>{tool.description}</p>
              </article>
            </TiltCard>
          ))}
        </div>

        <InteractiveTerminal />
      </div>
    </section>
  );
}

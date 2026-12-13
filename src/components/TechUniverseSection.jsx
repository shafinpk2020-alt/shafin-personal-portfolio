import React, { useMemo, useState } from 'react';
import { Box, Orbit, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { TECH_UNIVERSE_MODELS } from '../data/portfolioData';
import Heading3D from './Heading3D';
import Scene from './Scene';
import SceneFallback from './SceneFallback';
import Tabs from './Tabs';
import TechIcon from './TechIcon';

const loadTech = () => import('../three/scenes/tech');

const CLUSTERS = [
  { key: 'all', label: 'All', defaultTech: 'react' },
  { key: 'frontend', label: 'Frontend', defaultTech: 'react' },
  { key: 'backend', label: 'Backend', defaultTech: 'nodejs' },
  { key: 'databases', label: 'Database', defaultTech: 'sqlite' },
  { key: 'cybersecurity', label: 'Cybersecurity', defaultTech: 'kali-linux' },
  { key: 'tools', label: 'Tools', defaultTech: 'vscode' },
];

const VIEWS = [
  { key: 'constellation', label: 'Environment', icon: Orbit },
  { key: 'inspector', label: 'Inspect one', icon: Box },
];

export default function TechUniverseSection() {
  const [activeCluster, setActiveCluster] = useState('all');
  const [selectedTechId, setSelectedTechId] = useState('react');
  const [viewMode, setViewMode] = useState('constellation');
  const [zoomLevel, setZoomLevel] = useState(1);

  const selected = TECH_UNIVERSE_MODELS.find((m) => m.id === selectedTechId) || TECH_UNIVERSE_MODELS[0];
  const chips = TECH_UNIVERSE_MODELS.filter((m) => activeCluster === 'all' || m.cluster === activeCluster);

  const pickCluster = (key) => {
    setActiveCluster(key);
    if (key !== 'all') setSelectedTechId(CLUSTERS.find((c) => c.key === key).defaultTech);
  };

  const sceneProps = useMemo(
    () => ({ models: TECH_UNIVERSE_MODELS, activeCluster, selectedTechId, viewMode, zoomLevel, onSelectTech: setSelectedTechId }),
    [activeCluster, selectedTechId, viewMode, zoomLevel]
  );
  const zoomBy = (d) => setZoomLevel((z) => Math.min(1.38, Math.max(0.72, Number((z + d).toFixed(2)))));

  return (
    <section id="tech-universe" className="section">
      <div className="container">
        <Heading3D lead="Every tool I work with, as an object you can turn over. Switch environment, drag to spin, and select one to see where I've used it.">
          The tools I build with
        </Heading3D>
        <div className="stage-controls">
          <Tabs items={CLUSTERS} value={activeCluster} onChange={pickCluster} label="3D skill environment" />
          <Tabs items={VIEWS} value={viewMode} onChange={setViewMode} label="3D view mode" />
        </div>
      </div>

      <div className="stage always-dark stage-tech">
        <Scene
          className="stage-scene"
          load={loadTech}
          props={sceneProps}
          label="Floating 3D logo cards for each technology"
          fallback={<SceneFallback icons={chips.slice(0, 8).map((c) => c.name)} />}
        />
        <div className="container stage-overlay">
          <article className="panel3d" aria-live="polite">
            <div className="panel-title">
              <TechIcon name={selected.name} size={30} />
              <div>
                <h3>{selected.name}</h3>
                <span>
                  {selected.clusterLabel}. {selected.status}
                </span>
              </div>
            </div>
            <p>{selected.summary}</p>
            <h4>Where I've used it</h4>
            <ul className="check-row">
              {selected.usedIn.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </article>
        </div>
        <div className="container stage-bar stage-bar-end">
          <div className="zoom-controls needs-3d">
            <button type="button" className="icon-btn" aria-label="Zoom in" onClick={() => zoomBy(-0.14)}>
              <ZoomIn size={17} />
            </button>
            <button type="button" className="icon-btn" aria-label="Zoom out" onClick={() => zoomBy(0.14)}>
              <ZoomOut size={17} />
            </button>
            <button type="button" className="icon-btn" aria-label="Reset zoom" onClick={() => setZoomLevel(1)}>
              <RotateCcw size={17} />
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="chip-row" role="group" aria-label="Select a technology">
          {chips.map((item) => (
            <button
              key={item.id}
              type="button"
              className="skill-pill"
              aria-pressed={item.id === selectedTechId}
              onClick={() => setSelectedTechId(item.id)}
            >
              <TechIcon name={item.name} size={17} />
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

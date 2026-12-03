import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { Box, Layers, Orbit, RotateCcw, Sparkles, ZoomIn, ZoomOut } from 'lucide-react';
import { TECH_UNIVERSE_MODELS } from '../data/portfolioData';

const TechConstellation3D = lazy(() => import('./TechConstellation3D'));

const CLUSTERS = [
  { key: 'all', label: 'All Nodes' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'programming', label: 'Programming' },
  { key: 'databases', label: 'Databases' },
  { key: 'cybersecurity', label: 'Cybersecurity' },
  { key: 'tools', label: 'Dev Tools' },
];

export default function TechUniverseSection() {
  const [activeCluster, setActiveCluster] = useState('all');
  const [selectedTechId, setSelectedTechId] = useState('python');
  const [viewMode, setViewMode] = useState('constellation'); // 'constellation' | 'inspector'
  const [zoomLevel, setZoomLevel] = useState(1);

  const selectedTech =
    TECH_UNIVERSE_MODELS.find((m) => m.id === selectedTechId) || TECH_UNIVERSE_MODELS[0];

  const filteredChips = TECH_UNIVERSE_MODELS.filter(
    (m) => activeCluster === 'all' || m.cluster === activeCluster
  );

  return (
    <section id="tech-universe" className="section section-lab cyber-grid-bg">
      <div className="container">
        <div className="section-header-row">
          <motion.div
            className="section-header"
            style={{ marginBottom: 0 }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">02 / 3D TECHNOLOGY CONSTELLATION</span>
            <h2 className="section-title">Individual 3D Technology Universe</h2>
            <p className="section-subtitle">
              Every verified technology has its own dedicated 3D object orbiting the central digital core. Drag to rotate, scroll to zoom, or click any model to inspect it up close.
            </p>
          </motion.div>

          {/* View Mode Toggle: Constellation vs Single 3D Model Gallery */}
          <div className="filter-bar" role="group" aria-label="Switch 3D technology view mode">
            <button
              type="button"
              onClick={() => setViewMode('constellation')}
              className={`filter-tab${viewMode === 'constellation' ? ' is-active-sec' : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Orbit size={14} />
              3D Constellation
            </button>
            <button
              type="button"
              onClick={() => setViewMode('inspector')}
              className={`filter-tab${viewMode === 'inspector' ? ' is-active-sec' : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Box size={14} />
              3D Model Inspector
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="filter-bar"
          style={{ marginBottom: '1.25rem', width: 'fit-content' }}
          role="group"
          aria-label="Filter 3D technology clusters"
        >
          {CLUSTERS.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setActiveCluster(c.key)}
              className={`filter-tab${activeCluster === c.key ? ' is-active-dev' : ''}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="about-layout" style={{ alignItems: 'stretch' }}>
          {/* 3D Interactive Universe Canvas */}
          <div className="hero-3d-stage" style={{ minHeight: '320px', height: 'clamp(330px, 48vw, 510px)' }}>
            <Suspense
              fallback={
                <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
                  <Sparkles size={40} color="#00FF88" />
                </div>
              }
            >
              <TechConstellation3D
                models={TECH_UNIVERSE_MODELS}
                activeCluster={activeCluster}
                selectedTechId={selectedTechId}
                viewMode={viewMode}
                zoomLevel={zoomLevel}
                onSelectTech={(id) => setSelectedTechId(id)}
              />
            </Suspense>

            <div
              className="font-mono hero-stage-pill"
              style={{
                position: 'absolute',
                top: '0.9rem',
                left: '0.9rem',
                padding: '0.32rem 0.72rem',
                borderRadius: '999px',
                background: 'rgba(3, 7, 5, 0.82)',
                border: '1px solid rgba(0, 255, 136, 0.28)',
                fontSize: '0.7rem',
                color: 'var(--accent-neon)',
                pointerEvents: 'none',
              }}
            >
              {viewMode === 'constellation'
                ? 'DRAG TO ORBIT • CLICK MODEL'
                : `INSPECTING 3D MODEL // ${selectedTech.name.toUpperCase()}`}
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: '0.85rem',
                right: '0.85rem',
                zIndex: 5,
                display: 'flex',
                gap: '0.35rem',
              }}
            >
              <button
                type="button"
                className="icon-btn"
                style={{ width: 32, height: 32 }}
                aria-label="Zoom in 3D view"
                title="Zoom In"
                onClick={() => setZoomLevel((z) => Math.max(0.72, Number((z - 0.14).toFixed(2))))}
              >
                <ZoomIn size={14} />
              </button>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 32, height: 32 }}
                aria-label="Zoom out 3D view"
                title="Zoom Out"
                onClick={() => setZoomLevel((z) => Math.min(1.38, Number((z + 0.14).toFixed(2))))}
              >
                <ZoomOut size={14} />
              </button>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 32, height: 32 }}
                aria-label="Reset 3D zoom"
                title="Reset Zoom"
                onClick={() => setZoomLevel(1)}
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          {/* Floating Glass Inspector Panel + Individual Model Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'space-between' }}>
            <div
              className="glass-card card-pad card-sec"
              style={{ borderTop: `3px solid ${selectedTech.accent}` }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.85rem',
                }}
              >
                <span className="badge badge-sec font-mono" style={{ fontSize: '0.72rem' }}>
                  <Layers size={12} />
                  {selectedTech.clusterLabel}
                </span>
                <span className="badge badge-silver font-mono" style={{ fontSize: '0.72rem' }}>
                  {selectedTech.status}
                </span>
              </div>

              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.55rem' }}>
                {selectedTech.name}
              </h3>

              <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.93rem', lineHeight: 1.65 }}>
                {selectedTech.summary}
              </p>

              <div style={{ paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)' }}>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                  VERIFIED CONTEXT
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {selectedTech.usedIn.map((ctx) => (
                    <span key={ctx} className="badge badge-dev font-mono" style={{ fontSize: '0.72rem' }}>
                      {ctx}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Individual 3D Model Selector Grid */}
            <div className="glass-card" style={{ padding: '1rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.7rem',
                }}
              >
                <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-neon)' }}>
                  SELECT 3D TECHNOLOGY MODEL ({filteredChips.length})
                </span>
                {viewMode === 'constellation' && (
                  <button
                    type="button"
                    className="btn btn-sec btn-sm"
                    style={{ minHeight: 28, padding: '0.22rem 0.6rem', fontSize: '0.72rem' }}
                    onClick={() => setViewMode('inspector')}
                  >
                    Isolate Model
                  </button>
                )}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {filteredChips.map((item) => {
                  const active = item.id === selectedTechId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedTechId(item.id)}
                      className="skill-pill"
                      style={{
                        borderColor: active ? 'var(--accent-neon)' : 'var(--border-subtle)',
                        background: active ? 'var(--accent-neon-soft)' : 'var(--bg-inset)',
                        color: active ? 'var(--accent-neon)' : 'var(--text-main)',
                      }}
                    >
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 99,
                          background: item.accent,
                          flexShrink: 0,
                        }}
                      />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

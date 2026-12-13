import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Expand, Globe, Lock } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import Heading3D from './Heading3D';
import Modal from './Modal';
import Scene from './Scene';
import SceneFallback from './SceneFallback';
import Tabs from './Tabs';
import TechIcon from './TechIcon';

const loadProject = () => import('../three/scenes/project');

const FILTERS = [
  { key: 'all', label: `All (${PROJECTS.length})` },
  { key: 'dev', label: 'Web & Python' },
  { key: 'sec', label: 'Cybersecurity & 3D' },
  { key: 'hybrid', label: 'AI / ML' },
];

function ProjectVisual({ project }) {
  const props = useMemo(() => ({ project }), [project]);
  return (
    <figure className="project-visual always-dark">
      <Scene
        load={loadProject}
        props={props}
        label={`3D preview of ${project.title}`}
        fallback={<SceneFallback icons={project.techStack.slice(0, 4)} />}
      />
      <figcaption>{project.screenshot ? 'Real screenshot on the display' : 'Illustrative interface, sample data'}</figcaption>
    </figure>
  );
}

function ProjectLinks({ project, children }) {
  return (
    <div className="project-links">
      {children}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          <TechIcon name="GitHub" size={17} />
          GitHub
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          <Globe size={17} />
          Live demo
        </a>
      )}
      {!project.githubUrl && !project.liveUrl && (
        <a href="#contact" className="text-link">
          <Lock size={15} />
          Source on request
        </a>
      )}
    </div>
  );
}

function TechRow({ items }) {
  return (
    <ul className="tech-row" aria-label="Technologies">
      {items.map((t) => (
        <li key={t}>
          <TechIcon name={t} size={17} />
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const shown = PROJECTS.filter((p) => filter === 'all' || p.domain === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header-row">
          <Heading3D lead="Five builds, each running on its own device. Move your pointer across a scene or drag to turn it.">
            Projects you can walk around
          </Heading3D>
          <Tabs items={FILTERS} value={filter} onChange={setFilter} label="Filter projects" />
        </div>

        <div className="project-list">
          {shown.map((project) => (
            <article key={project.id} className="project-row">
              <ProjectVisual project={project} />
              <motion.div
                className="project-copy"
                initial={{ opacity: 0, rotateY: 18, x: 30, transformPerspective: 1100 }}
                whileInView={{ opacity: 1, rotateY: 0, x: 0, transformPerspective: 1100 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="card-sub">
                  {project.category}. {project.status}
                </span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="feature-list">
                  {project.features.map((f) => (
                    <li key={f}>
                      <Check size={17} />
                      {f}
                    </li>
                  ))}
                </ul>
                <TechRow items={project.techStack} />
                <ProjectLinks project={project}>
                  <button type="button" className="btn btn-primary" onClick={() => setOpen(project)}>
                    <Expand size={17} />
                    Open project
                  </button>
                </ProjectLinks>
              </motion.div>
            </article>
          ))}
        </div>
      </div>

      {open && (
        <Modal labelledBy="project-modal-title" onClose={() => setOpen(null)} maxWidth="980px" closeLabel="Close project details" className="project-modal">
          <ProjectVisual project={open} />
          <span className="card-sub">{open.category}</span>
          <h3 id="project-modal-title">{open.title}</h3>
          <div className="modal-columns">
            <div>
              <h4>Objective</h4>
              <p>{open.objective}</p>
              <h4>Features and scope</h4>
              <ul className="feature-list">
                {open.features.map((f) => (
                  <li key={f}>
                    <Check size={17} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Modules</h4>
              <ul className="module-list">
                {open.modules.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <h4>Built with</h4>
              <TechRow items={open.techStack} />
            </div>
          </div>
          <ProjectLinks project={open}>
            <button type="button" className="btn btn-primary" onClick={() => setOpen(null)}>
              Close
            </button>
          </ProjectLinks>
        </Modal>
      )}
    </section>
  );
}

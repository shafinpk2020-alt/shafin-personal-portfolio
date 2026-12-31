import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Compass, GraduationCap, Monitor, ShieldCheck } from 'lucide-react';
import { ABOUT_CONTENT, EDUCATION_TIMELINE, PORTFOLIO_STATS, PROFILE } from '../data/portfolioData';
import { revealOnce, useGsap } from '../lib/scroll';
import Heading3D from './Heading3D';
import Scene from './Scene';
import SceneFallback from './SceneFallback';
import TiltCard from './TiltCard';

const loadDesk = () => import('../three/scenes/desk');

const [career, journey, security] = ABOUT_CONTENT.paragraphs;
const { educationSummary } = PROFILE;

const CHAPTERS = [
  { id: 'journey', icon: Monitor, label: 'Development journey', text: journey },
  { id: 'education', icon: GraduationCap, label: 'Education' },
  { id: 'security', icon: ShieldCheck, label: 'Cybersecurity', text: security },
  { id: 'career', icon: Compass, label: 'Career interests', text: career },
];

function Chapter({ chapter }) {
  return (
    <>
      <h3>{chapter.label}</h3>
      {chapter.text && <p>{chapter.text}</p>}
      {chapter.id === 'education' && (
        <ol className="edu-list">
          {EDUCATION_TIMELINE.map((e) => (
            <li key={e.id}>
              <strong>{e.degree}</strong>
              {e.current && <span>{e.institution}</span>}
              <span>
                {e.period}. {e.score}
              </span>
            </li>
          ))}
        </ol>
      )}
      {chapter.id === 'career' && (
        <p className="chapter-note">
          <span className="status-dot" aria-hidden="true" />
          {PROFILE.availability}
        </p>
      )}
    </>
  );
}

export default function About() {
  const [active, setActive] = useState('journey');
  const chapter = CHAPTERS.find((c) => c.id === active);
  const sceneProps = useMemo(() => ({ active, onSelect: setActive }), [active]);

  const ref = useRef(null);
  useGsap(ref, () => {
    revealOnce('.fact-sheet > div', { from: { y: 0, x: -18 }, stagger: 0.05 });
    revealOnce('.about-facts .tilt-card-wrap', { from: { y: 36, scale: 0.96 } });
  });

  const facts = [
    ['Name', educationSummary.name],
    ['Education', educationSummary.education],
    ['College', educationSummary.college],
    ['Location', educationSummary.location],
    ['Expected graduation', educationSummary.expectedGraduation],
    ['Current SGPA', educationSummary.currentSGPA],
  ];

  return (
    <section ref={ref} id="about" className="section">
      <div className="container">
        <Heading3D lead="Pick something up from my desk. Each object opens a part of how I got here and where I'm heading.">
          {ABOUT_CONTENT.heading}
        </Heading3D>
      </div>

      <div className="stage always-dark stage-desk">
        <Scene
          className="stage-scene"
          load={loadDesk}
          props={sceneProps}
          label="3D desk with a workstation, graduation cap, security shield and compass"
          fallback={<SceneFallback icons={['React', 'Node.js', 'Python', 'Network Security']} />}
        />
        <div className="container stage-overlay">
          <div className="panel3d" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, rotateY: -35, x: 24 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={{ opacity: 0, rotateY: 25, x: -16 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
              >
                <Chapter chapter={chapter} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="container stage-bar">
          <div className="object-tabs" role="group" aria-label="Choose a part of my story">
            {CHAPTERS.map(({ id, icon: Icon, label }) => (
              <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)}>
                <Icon size={20} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container about-facts">
        <dl className="fact-sheet">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd className="break-anywhere">{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="check-row" aria-label="Focus areas">
          {ABOUT_CONTENT.highlights.map((item) => (
            <li key={item}>
              <CheckCircle2 size={16} color="var(--accent-emerald)" />
              {item}
            </li>
          ))}
        </ul>

        <div className="grid-4">
          {PORTFOLIO_STATS.map((stat) => (
            <TiltCard key={stat.id} maxTilt={9}>
              <div className="glass-card stat-card">
                <div className="stat-value" data-v={stat.value}>
                  <span>{stat.value}</span>
                </div>
                <strong>{stat.label}</strong>
                <span>{stat.detail}</span>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

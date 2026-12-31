import React, { useRef, useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { revealOnce, useGsap } from '../lib/scroll';
import { useMedia } from '../lib/useMedia';
import Heading3D from './Heading3D';
import Pips from './Pips';
import SkillRadar from './SkillRadar';
import Tabs from './Tabs';
import TechIcon from './TechIcon';
import TiltCard from './TiltCard';

// Security leads this portfolio, so its skills come first.
const AREAS = [...SKILL_CATEGORIES].sort((a, b) => (b.id === 'cybersecurity') - (a.id === 'cybersecurity'));
const all = AREAS.flatMap((c) => c.items);
const applied = all.filter((i) => i.origin === 'project').length;

const ORIGINS = [
  { key: 'all', label: `All (${all.length})` },
  { key: 'project', label: `Used in projects (${applied})` },
  { key: 'known', label: `Coursework and labs (${all.length - applied})` },
];
const CATEGORIES = [
  { key: 'all', label: 'Every area' },
  ...AREAS.map((c) => ({ key: c.id, label: `${c.name} (${c.items.length})` })),
];

export default function Skills() {
  const [category, setCategory] = useState('all');
  const [origin, setOrigin] = useState('all');

  const wide = useMedia('(min-width: 1080px)');
  const ref = useRef(null);
  useGsap(ref, () => revealOnce('.skill-radar, .skill-group', { from: { y: 48 }, stagger: 0 }));

  const groups = AREAS.filter((c) => category === 'all' || c.id === category)
    .map((c) => ({ ...c, items: c.items.filter((i) => origin === 'all' || i.origin === origin) }))
    .filter((c) => c.items.length);

  return (
    <section ref={ref} id="skills" className="section">
      <div className="container">
        <Heading3D lead="What I've used in real builds, and what I've studied in coursework and labs. The bars show my own rating out of five.">
          Skills in detail
        </Heading3D>
        <div className="stage-controls">
          <Tabs items={CATEGORIES} value={category} onChange={setCategory} label="Skill area" />
          <Tabs items={ORIGINS} value={origin} onChange={setOrigin} label="How the skill was gained" />
        </div>

        {wide && <SkillRadar categories={AREAS} category={category} origin={origin} />}
        {!wide && groups.map((group) => (
          <div key={group.id} className="skill-group">
            <div className="skill-group-head">
              <h3>{group.name}</h3>
              <p>{group.description}</p>
            </div>
            <div key={origin} className="skill-grid card-deal">
              {group.items.map((item) => (
                <TiltCard key={item.name} maxTilt={12}>
                  <article className="glass-card skill-card-3d">
                    <span className="icon-tile">
                      <TechIcon name={item.name} size={28} />
                    </span>
                    <div>
                      <h4>{item.name}</h4>
                      <span className="card-sub">{item.levelLabel}</span>
                      <p>{item.summary}</p>
                      <Pips score={item.levelScore} />
                    </div>
                  </article>
                </TiltCard>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

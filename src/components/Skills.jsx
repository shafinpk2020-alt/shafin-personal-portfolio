import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import Heading3D from './Heading3D';
import Tabs from './Tabs';
import TechIcon from './TechIcon';
import TiltCard from './TiltCard';

const all = SKILL_CATEGORIES.flatMap((c) => c.items);
const applied = all.filter((i) => i.origin === 'project').length;

const ORIGINS = [
  { key: 'all', label: `All (${all.length})` },
  { key: 'project', label: `Used in projects (${applied})` },
  { key: 'known', label: `Coursework and labs (${all.length - applied})` },
];
const CATEGORIES = [
  { key: 'all', label: 'Every area' },
  ...SKILL_CATEGORIES.map((c) => ({ key: c.id, label: `${c.name} (${c.items.length})` })),
];

export default function Skills() {
  const [category, setCategory] = useState('all');
  const [origin, setOrigin] = useState('all');

  const groups = SKILL_CATEGORIES.filter((c) => category === 'all' || c.id === category)
    .map((c) => ({ ...c, items: c.items.filter((i) => origin === 'all' || i.origin === origin) }))
    .filter((c) => c.items.length);

  return (
    <section id="skills" className="section">
      <div className="container">
        <Heading3D lead="What I've used in real builds, and what I've studied in coursework and labs. The bars show my own rating out of five.">
          Skills in detail
        </Heading3D>
        <div className="stage-controls">
          <Tabs items={CATEGORIES} value={category} onChange={setCategory} label="Skill area" />
          <Tabs items={ORIGINS} value={origin} onChange={setOrigin} label="How the skill was gained" />
        </div>

        {groups.map((group) => (
          <div key={group.id} className="skill-group">
            <div className="skill-group-head">
              <h3>{group.name}</h3>
              <p>{group.description}</p>
            </div>
            <div className="skill-grid">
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
                      <span className="pips" role="img" aria-label={`Self-rated ${item.levelScore} out of 5`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <span key={n} className={n <= item.levelScore ? 'on' : ''} />
                        ))}
                      </span>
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

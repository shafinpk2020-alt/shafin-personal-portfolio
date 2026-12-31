import React, { useMemo, useState } from 'react';
import { TECH_UNIVERSE_MODELS } from '../data/portfolioData';
import Pips from './Pips';
import TechIcon from './TechIcon';

/* Geometry in SVG units, centred on 0,0. The inner ring holds skills used in projects. */
const VIEW = 344;
const RING = { project: 172, known: 282 };
const EDGE = 312;
const NODE = 54;
const SHORT = { cybersecurity: 'Cybersecurity', frontend: 'Frontend', backend: 'Backend', databases: 'Databases', tools: 'Tools' };

const at = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
const pct = (v) => `${(((v + VIEW) / (VIEW * 2)) * 100).toFixed(3)}%`;

/** Gives each area an arc wide enough for its busiest ring, then spaces its skills evenly. */
function layout(categories) {
  const need = categories.map((c) => {
    const inner = c.items.filter((i) => i.origin === 'project').length;
    return Math.max((inner * NODE) / RING.project, ((c.items.length - inner) * NODE) / RING.known) + 0.08;
  });
  const total = need.reduce((a, b) => a + b, 0);
  const spans = need.map((n) => (n / total) * Math.PI * 2);
  let cursor = -Math.PI / 2 - spans[0] / 2; // the first area sits at the top
  return categories.map((c, i) => {
    const start = cursor;
    cursor += spans[i];
    const nodes = Object.keys(RING).flatMap((origin) => {
      const items = c.items.filter((item) => item.origin === origin);
      return items.map((item, k) => {
        const [x, y] = at(RING[origin], start + ((k + 0.5) / items.length) * spans[i]);
        return { item, x, y };
      });
    });
    return { ...c, start, end: cursor, nodes };
  });
}

/** Label path along the rim, reversed in the lower half so text is never upside down. */
function rimPath({ start, end }) {
  const lower = Math.sin((start + end) / 2) > 0;
  const r = lower ? EDGE + 21 : EDGE + 10;
  const [a, b] = lower ? [end, start] : [start, end];
  const [x1, y1] = at(r, a);
  const [x2, y2] = at(r, b);
  return `M${x1} ${y1}A${r} ${r} 0 ${end - start > Math.PI ? 1 : 0} ${lower ? 0 : 1} ${x2} ${y2}`;
}

export default function SkillRadar({ categories, category, origin }) {
  const sectors = useMemo(() => layout(categories), [categories]);
  const [picked, setPicked] = useState(null);
  const [hot, setHot] = useState(null);

  const matches = (sector, item) => (category === 'all' || sector.id === category) && (origin === 'all' || item.origin === origin);
  const visible = sectors.flatMap((s) => s.nodes.filter((n) => matches(s, n.item)));
  // Nothing is chosen at first, and a filter can hide the chosen skill; fall back to the first one still showing.
  const current = visible.find((n) => n.item.name === picked) || visible[0] || sectors[0].nodes[0];
  const { item } = current;
  const usedIn = TECH_UNIVERSE_MODELS.find((m) => m.name === item.name)?.usedIn;

  const hover = (name) => ({ onPointerEnter: () => setHot(name), onPointerLeave: () => setHot(null) });

  return (
    <div className="skill-radar">
      {/* The list beside it offers the same choices to keyboards and screen readers. */}
      <div className="radar-plot" aria-hidden="true">
        <span className="radar-sweep" />
        <svg viewBox={`${-VIEW} ${-VIEW} ${VIEW * 2} ${VIEW * 2}`}>
          <circle r={EDGE} className="radar-disc" />
          {[RING.project, RING.known].map((r) => (
            <circle key={r} r={r} className="radar-ring" />
          ))}
          {sectors.map((s) => {
            const [x1, y1] = at(78, s.start);
            const [x2, y2] = at(EDGE, s.start);
            const on = category === 'all' || category === s.id;
            return (
              <g key={s.id} className={on ? '' : 'is-dim'}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} className="radar-spoke" />
                <path id={`rim-${s.id}`} d={rimPath(s)} fill="none" />
                <text className="radar-label">
                  <textPath href={`#rim-${s.id}`} startOffset="50%" textAnchor="middle">
                    {SHORT[s.id]}
                  </textPath>
                </text>
              </g>
            );
          })}
          <line x1="0" y1="0" x2={current.x} y2={current.y} className="radar-link" />
        </svg>
        <span className="radar-core">
          <TechIcon name={item.name} size={46} />
        </span>
        {sectors.flatMap((s) =>
          s.nodes.map((n) => {
            const { name } = n.item;
            const cls = [
              'radar-node',
              n.item.origin === 'project' ? 'is-used' : '',
              matches(s, n.item) ? '' : 'is-dim',
              name === item.name ? 'is-picked' : '',
              name === hot ? 'is-hot' : '',
            ];
            return (
              <button key={name} type="button" tabIndex={-1} className={cls.filter(Boolean).join(' ')} style={{ left: pct(n.x), top: pct(n.y) }} onClick={() => setPicked(name)} {...hover(name)}>
                <TechIcon name={name} size={22} />
                <span className="radar-tip">{name}</span>
              </button>
            );
          })
        )}
      </div>

      <div className="radar-side">
        <article className="glass-card radar-detail" aria-live="polite">
          <div className="panel-title">
            <span className="icon-tile">
              <TechIcon name={item.name} size={28} />
            </span>
            <div>
              <h3>{item.name}</h3>
              <span className="card-sub">{item.levelLabel}</span>
            </div>
            <Pips score={item.levelScore} />
          </div>
          <p>{item.summary}</p>
          {usedIn && (
            <p className="radar-used">
              <strong>Where I&apos;ve used it:</strong> {usedIn.join(', ')}
            </p>
          )}
        </article>

        <div className="radar-index">
          {sectors.map((s) => (
            <div key={s.id} className={category === 'all' || category === s.id ? '' : 'is-dim'}>
              <h4>{s.name}</h4>
              <ul>
                {s.nodes.map(({ item: skill }) => (
                  <li key={skill.name}>
                    <button
                      type="button"
                      aria-pressed={skill.name === item.name}
                      disabled={!matches(s, skill)}
                      className={skill.name === hot ? 'is-hot' : ''}
                      onClick={() => setPicked(skill.name)}
                      {...hover(skill.name)}
                    >
                      {skill.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="radar-legend">
            <span className="key-used" /> Used in projects
            <span className="key-known" /> Coursework and labs
          </p>
        </div>
      </div>
    </div>
  );
}

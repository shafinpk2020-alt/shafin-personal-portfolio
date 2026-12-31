import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FULLSTACK_ARCHITECTURE } from '../data/portfolioData';
import { isReduced, useMotionMode } from '../lib/motion';
import Heading3D from './Heading3D';
import Scene from './Scene';
import SceneFallback from './SceneFallback';
import TechIcon from './TechIcon';

const loadPipeline = () => import('../three/scenes/pipeline');

export default function FullStackSection() {
  const [active, setActive] = useState(0);
  const stageRef = useRef(null);
  const touched = useRef(false);
  const mode = useMotionMode();

  const pick = useCallback((i) => {
    touched.current = true;
    setActive(i);
  }, []);
  const sceneProps = useMemo(() => ({ active, onActive: pick }), [active, pick]);

  // Follow the request from station to station until the visitor takes over.
  useEffect(() => {
    if (isReduced()) return undefined;
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(stageRef.current);
    const timer = setInterval(() => {
      if (visible && !touched.current) setActive((a) => (a + 1) % FULLSTACK_ARCHITECTURE.length);
    }, 2800);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [mode]);

  return (
    <section id="fullstack" className="section">
      <div className="container">
        <Heading3D lead="How a request moves through the applications I build, from the browser to the API, into the database and back out as working software.">
          One request, end to end
        </Heading3D>
      </div>

      <div ref={stageRef} className="stage always-dark stage-pipeline">
        <Scene
          className="stage-scene"
          load={loadPipeline}
          props={sceneProps}
          label="3D pipeline: browser, server, database and finished application, with data moving between them"
          fallback={<SceneFallback icons={['React', 'Node.js', 'SQLite', 'JavaScript']} />}
        />
        <ol className="container pipeline-steps">
          {FULLSTACK_ARCHITECTURE.map((stage, i) => (
            <li key={stage.step} className={active === i ? 'is-active' : ''} onPointerEnter={() => pick(i)}>
              <button type="button" aria-pressed={active === i} onClick={() => pick(i)}>
                {stage.layer}
              </button>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
              <ul className="tech-row">
                {stage.tech.map((t) => (
                  <li key={t}>
                    <TechIcon name={t} size={15} />
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

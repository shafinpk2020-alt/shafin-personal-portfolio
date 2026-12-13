import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ACHIEVEMENTS,
  EDUCATION_TIMELINE,
  INTERNSHIP_EXPERIENCE,
  STRENGTHS,
  TECHNICAL_EXPERIENCE,
} from '../data/portfolioData';
import { isReduced } from '../lib/motion';
import Heading3D from './Heading3D';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceAndEducation() {
  const ref = useRef(null);

  useEffect(() => {
    if (isReduced()) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.rail').forEach((rail) => {
        gsap.fromTo(
          rail.querySelector('.rail-fill'),
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: rail, start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } }
        );
      });
      gsap.utils.toArray('.rail-item').forEach((item) => {
        gsap.from(item.querySelector('.glass-card'), {
          rotateX: -32,
          y: 60,
          opacity: 0,
          transformOrigin: '50% 100%',
          ease: 'none',
          scrollTrigger: { trigger: item, start: 'top 98%', end: 'top 70%', scrub: 0.5 },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      <section id="experience" className="section section-alt">
        <div className="container exp-edu-grid">
          <div>
            <Heading3D size="md">Experience and project work</Heading3D>
            <div className="rail">
              <span className="rail-fill" aria-hidden="true" />
              {INTERNSHIP_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="rail-item">
                  <article className="glass-card card-pad">
                    <span className="card-sub">Internship, {exp.duration.toLowerCase()}</span>
                    <h3>{exp.title}</h3>
                    <p>{exp.description}</p>
                    <p className="stack-line">{exp.technology}</p>
                  </article>
                </div>
              ))}
              {TECHNICAL_EXPERIENCE.map((item) => (
                <div key={item.id} className="rail-item">
                  <article className="glass-card card-pad">
                    <span className="card-sub">{item.role}</span>
                    <h3>{item.project}</h3>
                    <p className="panel-sub">{item.focus}</p>
                    <p>{item.summary}</p>
                    <p className="stack-line">{item.stack.join(', ')}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div id="education">
            <Heading3D size="md">Education</Heading3D>
            <div className="rail">
              <span className="rail-fill" aria-hidden="true" />
              {EDUCATION_TIMELINE.map((edu) => (
                <div key={edu.id} className="rail-item">
                  <article className="glass-card card-pad">
                    <span className="card-sub">{edu.period}</span>
                    <h3>{edu.degree}</h3>
                    {edu.current && <p>{edu.institution}</p>}
                    <p className="score">{edu.score}</p>
                  </article>
                </div>
              ))}
            </div>

            <div className="milestones">
              {ACHIEVEMENTS.map((a) => (
                <TiltCard key={a.id} maxTilt={10}>
                  <div className="glass-card stat-card">
                    <div className="stat-value" data-v={a.metric}>
                      <span>{a.metric}</span>
                    </div>
                    <strong>{a.title}</strong>
                    <span>{a.detail}</span>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Heading3D lead="Habits that shape how I learn new stacks, debug software and work with a team.">How I work</Heading3D>
          <div className="strength-grid">
            {STRENGTHS.map((s) => (
              <div key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

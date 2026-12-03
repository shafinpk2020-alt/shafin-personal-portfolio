import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Briefcase, Clock, GraduationCap, Lightbulb, Sparkles } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  INTERNSHIP_EXPERIENCE,
  STRENGTHS,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceAndEducation() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.timeline-anim-item', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Internship Experience & Education */}
      <section ref={sectionRef} id="experience" className="section">
        <div className="container">
          <div className="exp-edu-grid">
            {/* Vertical Timeline: Internship Experience */}
            <div>
              <div className="section-header" style={{ marginBottom: '2rem' }}>
                <span className="section-eyebrow">05 / INTERNSHIP EXPERIENCE</span>
                <h2 className="section-title">Practical Project Exposure</h2>
              </div>

              <div className="timeline">
                {INTERNSHIP_EXPERIENCE.map((exp) => (
                  <div key={exp.id} className="timeline-item timeline-anim-item">
                    <span className="timeline-node sec" aria-hidden="true" />
                    <div className="glass-card card-pad card-sec">
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          marginBottom: '0.75rem',
                        }}
                      >
                        <span className="badge badge-sec">
                          <Briefcase size={13} />
                          Internship Project
                        </span>
                        <span className="badge badge-hybrid font-mono">
                          <Clock size={12} />
                          {exp.duration}
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.18rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                        {exp.title}
                      </h3>
                      <p
                        className="font-mono"
                        style={{
                          margin: '0 0 0.75rem',
                          fontSize: '0.84rem',
                          color: 'var(--accent-neon)',
                        }}
                      >
                        {exp.project}
                      </p>
                      <p
                        style={{
                          margin: '0 0 0.9rem',
                          fontSize: '0.93rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {exp.description}
                      </p>

                      <div
                        style={{
                          paddingTop: '0.75rem',
                          borderTop: '1px solid var(--border-subtle)',
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '0.35rem 0.5rem',
                          fontSize: '0.84rem',
                          color: 'var(--text-main)',
                        }}
                      >
                        <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                          TECH:
                        </span>
                        <span>{exp.technology}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vertical Timeline: Education */}
            <div id="education">
              <div className="section-header" style={{ marginBottom: '2rem' }}>
                <span className="section-eyebrow">06 / EDUCATION</span>
                <h2 className="section-title">Academic Background</h2>
              </div>

              <div className="timeline">
                {EDUCATION_TIMELINE.map((edu) => (
                  <div key={edu.id} className="timeline-item timeline-anim-item">
                    <span className={`timeline-node ${edu.current ? 'sec' : ''}`} aria-hidden="true" />
                    <div className={`glass-card card-pad ${edu.current ? 'card-dev' : ''}`}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          marginBottom: '0.55rem',
                        }}
                      >
                        <span className={`badge ${edu.current ? 'badge-dev' : ''}`}>
                          <GraduationCap size={13} />
                          {edu.period}
                        </span>
                        <span className="badge badge-sec font-mono">{edu.score}</span>
                      </div>

                      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                        {edu.degree}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Strengths */}
      <section className="section section-alt">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">PROFESSIONAL STRENGTHS</span>
            <h2 className="section-title">Core Engineering &amp; Teamwork Traits</h2>
            <p className="section-subtitle">
              Habits and mindset guiding how I learn new stacks, debug software, and collaborate with teams.
            </p>
          </motion.div>

          <div className="grid-4">
            {STRENGTHS.map((item, idx) => (
              <motion.div
                key={item.name}
                className={`glass-card ${idx % 2 === 0 ? 'card-dev' : 'card-sec'}`}
                style={{ padding: '1.25rem' }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    marginBottom: '0.55rem',
                  }}
                >
                  {idx % 2 === 0 ? (
                    <Lightbulb size={18} color="var(--accent-emerald)" />
                  ) : (
                    <Sparkles size={18} color="var(--accent-neon)" />
                  )}
                  <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{item.name}</h3>
                </div>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

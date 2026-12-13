import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import { HERO_IDENTITY_CARDS, PROFILE } from '../data/portfolioData';
import Scene from './Scene';
import SceneFallback from './SceneFallback';
import TechIcon from './TechIcon';
import TiltCard from './TiltCard';

const loadHero = () => import('../three/scenes/hero');

const rise = (i) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.25 + i * 0.09, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  const heroRef = useRef(null);
  // 'idle' until the 3D letters are drawn, then 'lit'; 'flat' when WebGL is unavailable.
  const [scene, setScene] = useState('idle');
  const [first, ...rest] = PROFILE.heroHeading.split(' ');

  return (
    <>
      <section ref={heroRef} id="home" className={`hero always-dark is-${scene}`}>
        <Scene load={loadHero} eager className="hero-scene" eventTarget={heroRef} onReady={() => setScene('lit')} onFail={() => setScene('flat')} />

        <div className="container hero-layout">
          <div className="hero-copy">
            {/* Real text for readers and search engines; the 3D letters sit exactly on top of it. */}
            <h1 className="hero-name" data-slot="name">
              <span>{first}</span> <span>{rest.join(' ')}</span>
            </h1>

            <motion.p className="hero-role" {...rise(0)}>
              {PROFILE.professionalTitle}
            </motion.p>
            <motion.p className="hero-tagline" {...rise(1)}>
              {PROFILE.headline}
            </motion.p>
            <motion.p className="hero-description" {...rise(2)}>
              BCA student at MES Kalladi College, graduating April 2027. I build full stack web platforms, 3D interfaces and BlueWatch, a mini SOC for login monitoring.
            </motion.p>

            <motion.div className="hero-actions" {...rise(3)}>
              <a href="#projects" className="btn btn-primary">
                Explore My Work
                <ArrowRight size={17} />
              </a>
              <a href={PROFILE.resumeFile} download={PROFILE.resumeFileName} className="btn btn-outline">
                <Download size={17} />
                Download Resume
              </a>
              <a href="#contact" className="btn btn-outline">
                <Send size={16} />
                Contact Me
              </a>
            </motion.div>

            <motion.div className="hero-meta" {...rise(4)}>
              <span className="hero-status">
                <span className="status-dot" aria-hidden="true" />
                {PROFILE.availability}
              </span>
              <span className="hero-social">
                <a href={PROFILE.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                  <Github size={19} />
                </a>
                <a href={PROFILE.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                  <Linkedin size={19} />
                </a>
                <a href={`mailto:${PROFILE.contact.email}`} aria-label="Send an email">
                  <Mail size={19} />
                </a>
              </span>
            </motion.div>
          </div>
          <div className="hero-stage" data-slot="stage" aria-hidden="true">
            {scene === 'flat' && <SceneFallback icons={['React', 'Node.js', 'SQLite', 'Python', 'Network Security', 'Linux']} />}
          </div>
        </div>
      </section>

      <section className="identity" aria-label="What I do">
        <div className="container identity-grid">
          {HERO_IDENTITY_CARDS.map((card) => (
            <TiltCard key={card.id} maxTilt={3}>
              <article className="glass-card identity-card">
                <h2>{card.title}</h2>
                <p>{card.description}</p>
                <ul>
                  {card.tags.map((tag) => (
                    <li key={tag}>
                      <TechIcon name={tag.split(' &')[0]} size={17} />
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </TiltCard>
          ))}
        </div>
      </section>
    </>
  );
}

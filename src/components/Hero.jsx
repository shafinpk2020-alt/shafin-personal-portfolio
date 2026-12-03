import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  Activity,
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Lock,
  Mail,
  Send,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { HERO_IDENTITY_CARDS, PROFILE } from '../data/portfolioData';

const CyberSecurityScene3D = lazy(() => import('./CyberSecurityScene3D'));

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="home" className="hero-section cyber-grid-bg">
      <div className="hero-orb hero-orb-dev" aria-hidden="true" />
      <div className="hero-orb hero-orb-sec" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-grid">
          {/* Left Column: Primary Identity, Title, CTAs & Socials */}
          <div>
            <div className="hero-badges-row hero-stagger">
              <span className="badge badge-sec" style={{ padding: '0.38rem 0.85rem' }}>
                <span className="status-dot" aria-hidden="true" />
                {PROFILE.availability}
              </span>
              <span className="badge badge-silver font-mono">
                <ShieldCheck size={13} color="var(--accent-neon)" />
                {PROFILE.fusionBanner}
              </span>
            </div>

            <p
              className="font-mono hero-stagger"
              style={{
                margin: '0 0 0.4rem',
                fontSize: '0.8rem',
                letterSpacing: '0.14em',
                color: 'var(--accent-neon)',
              }}
            >
              {PROFILE.greeting} SECURE_WORKSPACE
            </p>

            <h1 className="hero-title hero-stagger">
              {PROFILE.heroHeading}
            </h1>

            <p className="hero-role text-gradient-fusion hero-stagger">
              {PROFILE.professionalTitle}
            </p>

            <p className="hero-description hero-stagger">
              {PROFILE.heroDescription}
            </p>

            {/* Primary Call-To-Actions */}
            <div className="hero-actions hero-stagger">
              <a href="#projects" className="btn btn-primary">
                View My Projects
                <ArrowRight size={17} />
              </a>
              <a
                href={PROFILE.resumeFile}
                download={PROFILE.resumeFileName}
                className="btn btn-sec"
              >
                <Download size={17} />
                Download CV
              </a>
              <a href="#contact" className="btn btn-outline">
                <Send size={16} />
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div
              className="hero-stagger"
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.7rem' }}
            >
              <span
                className="font-mono"
                style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginRight: '0.2rem' }}
              >
                NODES //
              </span>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="badge"
                style={{ padding: '0.42rem 0.88rem', fontSize: '0.84rem' }}
              >
                <Github size={15} color="var(--accent-neon)" />
                GitHub
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="badge"
                style={{ padding: '0.42rem 0.88rem', fontSize: '0.84rem' }}
              >
                <Linkedin size={15} color="var(--accent-emerald)" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="badge"
                style={{ padding: '0.42rem 0.88rem', fontSize: '0.84rem' }}
              >
                <Mail size={15} color="var(--accent-lime)" />
                Email
              </a>
            </div>

            {/* Dual-Domain Identity Cards */}
            <div className="hero-identity-grid hero-stagger">
              {HERO_IDENTITY_CARDS.map((card) => {
                const isSec = card.accent === 'sec';
                return (
                  <div
                    key={card.id}
                    className={`glass-card ${isSec ? 'card-sec' : 'card-dev'}`}
                    style={{
                      padding: '1.05rem 1.15rem',
                      borderTop: `2px solid ${isSec ? 'var(--accent-neon)' : 'var(--accent-emerald)'}`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: '0.5rem',
                            display: 'grid',
                            placeItems: 'center',
                            background: isSec ? 'var(--accent-neon-soft)' : 'var(--accent-emerald-soft)',
                            color: isSec ? 'var(--accent-neon)' : 'var(--accent-emerald)',
                          }}
                        >
                          {isSec ? <ShieldCheck size={16} /> : <Code2 size={16} />}
                        </span>
                        <h2 style={{ fontSize: '0.84rem', fontWeight: 700, letterSpacing: '0.03em' }}>
                          {card.title}
                        </h2>
                      </div>
                      <Lock size={14} color="var(--text-muted)" />
                    </div>
                    <p
                      style={{
                        margin: '0 0 0.7rem',
                        fontSize: '0.83rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.5,
                      }}
                    >
                      {card.description}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`badge ${isSec ? 'badge-sec' : 'badge-dev'}`}
                          style={{ fontSize: '0.7rem' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive 3D Obsidian Cyber Shield + Holographic Panels */}
          <div className="hero-stagger">
            <div className="hero-3d-stage">
              <Suspense
                fallback={
                  <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
                    <ShieldCheck size={52} color="#00FF88" />
                  </div>
                }
              >
                <CyberSecurityScene3D />
              </Suspense>

              {/* Floating Holographic Code Panel */}
              <div
                className="hero-floating-window float-slow hide-mobile-float"
                style={{ top: '1rem', left: '1rem', maxWidth: '225px' }}
                aria-hidden="true"
              >
                <div
                  className="font-mono"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.67rem',
                    color: 'var(--accent-neon)',
                    marginBottom: '0.3rem',
                  }}
                >
                  <Terminal size={12} />
                  <span>sec_guard.js</span>
                </div>
                <pre
                  className="font-mono"
                  style={{
                    margin: 0,
                    fontSize: '0.68rem',
                    lineHeight: 1.45,
                    color: 'var(--text-secondary)',
                  }}
                >
                  <code>
                    {`shield: "ACTIVE"\nmode:   "DEVELOP_SECURE"`}
                  </code>
                </pre>
              </div>

              {/* Top Right Holographic Security Telemetry */}
              <div
                className="hero-floating-window float-slow-delayed hide-mobile-float"
                style={{
                  top: '1rem',
                  right: '1rem',
                  borderColor: 'rgba(200, 214, 206, 0.28)',
                  maxWidth: '185px',
                }}
                aria-hidden="true"
              >
                <div
                  className="font-mono"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.66rem',
                    color: 'var(--accent-silver)',
                  }}
                >
                  <Activity size={12} color="#00FF88" />
                  <span>SOC_TELEMETRY</span>
                </div>
                <div className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--accent-lime)', marginTop: '0.2rem' }}>
                  LOG_MONITOR // OK
                </div>
              </div>

              {/* Bottom Right Floating Stack Window */}
              <div
                className="hero-floating-window float-slow-delayed hide-mobile-float"
                style={{
                  bottom: '1rem',
                  right: '1rem',
                  borderColor: 'rgba(163, 255, 18, 0.34)',
                  maxWidth: '235px',
                }}
                aria-hidden="true"
              >
                <div
                  className="font-mono"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.65rem',
                    fontSize: '0.67rem',
                    color: 'var(--accent-lime)',
                    marginBottom: '0.26rem',
                  }}
                >
                  <span>bluewatch.soc</span>
                  <span style={{ color: 'var(--accent-neon)' }}>VERIFIED</span>
                </div>
                <div className="font-mono" style={{ fontSize: '0.67rem', color: 'var(--text-secondary)' }}>
                  Node.js • Express • SQLite
                </div>
              </div>

              {/* Bottom Left Interactive Hint */}
              <div
                className="font-mono hero-stage-pill"
                style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1rem',
                  zIndex: 4,
                  fontSize: '0.67rem',
                  color: 'var(--accent-silver)',
                  padding: '0.3rem 0.68rem',
                  borderRadius: '999px',
                  background: 'rgba(3, 7, 5, 0.78)',
                  border: '1px solid rgba(0, 255, 136, 0.25)',
                  pointerEvents: 'none',
                }}
              >
                3D SHIELD // CURSOR + SCROLL
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

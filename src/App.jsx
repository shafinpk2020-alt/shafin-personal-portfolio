import React, { useState, useEffect, useRef } from 'react';
import { MotionModeContext, applyMotion, initialMotion, isCoarse } from './lib/motion';
import { useScrollRefresh } from './lib/scroll';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechUniverseSection from './components/TechUniverseSection';
import CyberSecurityLabSection from './components/CyberSecurityLabSection';
import FullStackSection from './components/FullStackSection';
import HybridShowcase from './components/HybridShowcase';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import ExperienceAndEducation from './components/ExperienceAndEducation';
import Services from './components/Services';
import ResumeAndProfiles from './components/ResumeAndProfiles';
import Contact from './components/Contact';
import Footer from './components/Footer';

const SECTION_IDS = [
  'home',
  'about',
  'tech-universe',
  'cyber-lab',
  'fullstack',
  'skills',
  'projects',
  'certifications',
  'experience',
  'services',
  'resume',
  'contact',
];

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <motion.div className="scroll-progress-fill" style={{ scaleX }} />
    </div>
  );
}

/** Lives inside the motion context, so it follows the animation switch. */
function ScrollRefresh() {
  useScrollRefresh();
  return null;
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('shafin-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [motionMode, setMotionMode] = useState(initialMotion);
  const [activeSection, setActiveSection] = useState('home');
  const spotlightRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#060b11' : '#f4f8f6');
    }
    try {
      localStorage.setItem('shafin-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el || theme !== 'dark') return undefined;
    if (isCoarse() || motionMode === 'reduced') return undefined;

    const onPointerMove = (e) => {
      el.style.background = `radial-gradient(560px circle at ${e.clientX}px ${e.clientY}px, rgba(47, 123, 255, 0.13), rgba(34, 211, 238, 0.04) 44%, transparent 74%)`;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [theme, motionMode]);

  const toggleMotion = () => {
    const next = motionMode === 'full' ? 'reduced' : 'full';
    applyMotion(next, true);
    setMotionMode(next);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionModeContext.Provider value={motionMode}>
      <MotionConfig reducedMotion={motionMode === 'reduced' ? 'always' : 'never'}>
        <ScrollRefresh />
        <div id="top" className="app-shell">
          <ScrollProgressBar />
          <div className="backdrop" aria-hidden="true" />
          {theme === 'dark' && (
            <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />
          )}
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            motionMode={motionMode}
            onToggleMotion={toggleMotion}
            activeSection={activeSection}
          />
          <main id="main-content">
            <Hero />
            <About />
            <TechUniverseSection />
            <CyberSecurityLabSection />
            <FullStackSection />
            <HybridShowcase />
            <Skills />
            <Projects />
            <Certifications />
            <ExperienceAndEducation />
            <Services />
            <ResumeAndProfiles />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </MotionModeContext.Provider>
  );
}

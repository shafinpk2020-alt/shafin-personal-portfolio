import React, { useState, useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import CyberBackgroundLayers from './components/CyberBackgroundLayers';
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
  'contact',
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('shafin-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [activeSection, setActiveSection] = useState('home');
  const spotlightRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#030705' : '#F2F7F4');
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
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const onPointerMove = (e) => {
      el.style.background = `radial-gradient(540px circle at ${e.clientX}px ${e.clientY}px, rgba(0, 255, 136, 0.055), rgba(0, 201, 120, 0.025) 42%, transparent 72%)`;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="app-shell">
        <CyberBackgroundLayers theme={theme} />
        {theme === 'dark' && (
          <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />
        )}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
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
  );
}

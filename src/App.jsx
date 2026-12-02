import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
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
  'skills',
  'projects',
  'certifications',
  'experience',
  'services',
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

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#080D18' : '#F4F7FB');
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
      { rootMargin: '-35% 0px -55% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div id="top" className="app-shell">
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
  );
}

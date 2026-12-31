import React, { useState, useEffect } from 'react';
import { Download, Github, Linkedin, Menu, Moon, Pause, Play, ShieldCheck, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Navbar({ theme, onToggleTheme, motionMode, onToggleMotion, activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    // Lock <html>, not <body>: a locked body becomes its own scroller and carries the sticky bar away.
    const root = document.documentElement;
    root.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      root.style.overflow = '';
    };
  }, [mobileOpen]);

  const motionLabel = motionMode === 'full' ? 'Pause animations' : 'Play animations';

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand-logo" aria-label="SHAFIN.PK Home">
          <span className="brand-mark" aria-hidden="true">
            <ShieldCheck size={18} color="#fff" />
          </span>
          <span>
            SHAFIN<span style={{ color: 'var(--accent-neon)' }}>.PK</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link${isActive ? ' active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn hide-tablet-social"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <Github size={17} />
          </a>

          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn hide-tablet-social"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <Linkedin size={17} />
          </a>

          <button
            type="button"
            className={`icon-btn hide-phone${motionMode === 'reduced' ? ' motion-off' : ''}`}
            onClick={onToggleMotion}
            aria-pressed={motionMode === 'full'}
            aria-label={motionLabel}
            title={motionLabel}
          >
            {motionMode === 'full' ? <Pause size={17} /> : <Play size={17} />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            href={PROFILE.resumeFile}
            download={PROFILE.resumeFileName}
            className="btn btn-primary btn-sm"
            aria-label="Download Resume"
            title="Download Resume"
          >
            <Download size={15} />
            <span className="hide-xs">Resume</span>
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          aria-label="Mobile Navigation"
        >
          {NAV_LINKS.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className={`mobile-drawer-link${isActive ? ' active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span>{item.label}</span>
              </a>
            );
          })}
          <div
            style={{
              marginTop: '1rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border-subtle)',
              display: 'grid',
              gap: '0.75rem',
            }}
          >
            <button type="button" className="btn btn-outline show-phone" onClick={onToggleMotion}>
              {motionMode === 'full' ? <Pause size={16} /> : <Play size={16} />}
              {motionLabel}
            </button>
            <div style={{ display: 'flex', gap: '0.65rem' }}>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                style={{ flex: 1 }}
                onClick={handleLinkClick}
              >
                <Github size={15} />
                GitHub
              </a>
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                style={{ flex: 1 }}
                onClick={handleLinkClick}
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
            </div>
            <a
              href={PROFILE.resumeFile}
              download={PROFILE.resumeFileName}
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={handleLinkClick}
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

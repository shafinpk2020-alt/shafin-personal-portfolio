import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import TechIcon from './TechIcon';

const PROFILES = [
  { name: 'GitHub', href: PROFILE.contact.github },
  { name: 'LinkedIn', href: PROFILE.contact.linkedin },
  { name: 'WhatsApp', href: PROFILE.contact.whatsapp },
  { name: 'Email', href: `mailto:${PROFILE.contact.email}` },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-name">{PROFILE.displayName}</p>
            <p>{PROFILE.footerIdentity}</p>
            <p>{PROFILE.footerTagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="footer-nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="footer-profiles">
            {PROFILES.map((p) => (
              <li key={p.name}>
                <a href={p.href} target={p.name === 'Email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={p.name} title={p.name}>
                  <TechIcon name={p.name} size={21} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} {PROFILE.displayName}. Built with React, Three.js, Node.js and Express.
          </span>
          <a href="#home" className="text-link">
            <ArrowUp size={16} />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

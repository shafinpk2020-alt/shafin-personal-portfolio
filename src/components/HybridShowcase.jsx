import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Code2, ShieldCheck } from 'lucide-react';
import { HYBRID_SHOWCASE } from '../data/portfolioData';
import { isReduced } from '../lib/motion';
import Heading3D from './Heading3D';

gsap.registerPlugin(ScrollTrigger);

/** Two glass slabs that swing together around the centre as the page scrolls. */
export default function HybridShowcase() {
  const ref = useRef(null);

  useEffect(() => {
    if (isReduced() || window.innerWidth < 860) return undefined;
    const ctx = gsap.context(() => {
      const scrollTrigger = { trigger: ref.current, start: 'top 95%', end: 'center 55%', scrub: 0.6 };
      gsap.fromTo('.slab-left', { rotateY: 68, x: -110 }, { rotateY: 13, x: 0, ease: 'none', scrollTrigger });
      gsap.fromTo('.slab-right', { rotateY: -68, x: 110 }, { rotateY: -13, x: 0, ease: 'none', scrollTrigger: { ...scrollTrigger } });
      gsap.fromTo('.slab-core', { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { ...scrollTrigger } });
    }, ref);
    return () => ctx.revert();
  }, []);

  const sides = [
    { side: 'left', icon: Code2, title: HYBRID_SHOWCASE.leftTitle, items: HYBRID_SHOWCASE.leftItems },
    { side: 'right', icon: ShieldCheck, title: HYBRID_SHOWCASE.rightTitle, items: HYBRID_SHOWCASE.rightItems },
  ];

  return (
    <section className="section section-alt" aria-labelledby="hybrid-heading">
      <div className="container">
        <Heading3D id="hybrid-heading" align="center" lead="Modern application engineering, with security-conscious design and monitoring built in.">
          {HYBRID_SHOWCASE.heading}
        </Heading3D>
        <div ref={ref} className="slabs">
          {sides.map(({ side, icon: Icon, title, items }) => (
            <div key={side} className={`glass-card slab slab-${side}`}>
              <Icon size={34} />
              <h3>{title}</h3>
              <ul className="feature-list">
                {items.map((item) => (
                  <li key={item}>
                    <Check size={17} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="slab-core">{HYBRID_SHOWCASE.centerBadge}</p>
        </div>
      </div>
    </section>
  );
}

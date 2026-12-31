import React, { useRef } from 'react';
import { gsap } from '../lib/scroll';
import { isCoarse, isReduced } from '../lib/motion';

/** Lets a main call to action lean toward the pointer. Mouse only. */
export default function Magnetic({ children, className = '', pull = 0.22 }) {
  const ref = useRef(null);

  const move = (e) => {
    if (e.pointerType !== 'mouse' || isReduced() || isCoarse()) return;
    const r = ref.current.getBoundingClientRect();
    const x = gsap.getProperty(ref.current, 'x');
    const y = gsap.getProperty(ref.current, 'y');
    gsap.to(ref.current, {
      x: (e.clientX - (r.left - x) - r.width / 2) * pull,
      y: (e.clientY - (r.top - y) - r.height / 2) * pull,
      duration: 0.35,
      ease: 'power3.out',
      overwrite: true,
    });
  };
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: 'expo.out', overwrite: true, clearProps: 'transform' });

  return (
    <span ref={ref} className={`magnetic ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </span>
  );
}

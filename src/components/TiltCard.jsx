import React, { useRef } from 'react';
import { isReduced } from '../lib/motion';

const canTilt = () =>
  !isReduced() && !window.matchMedia('(pointer: coarse)').matches;

/** Tilts toward the pointer and carries a light that follows it across the face. */
export default function TiltCard({ children, className = '', style = {}, maxTilt = 5 }) {
  const innerRef = useRef(null);

  const handleMove = (e) => {
    const el = innerRef.current;
    if (!el || !canTilt()) return;
    const rect = el.parentElement.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    el.style.transform = `rotateX(${((0.5 - y) * maxTilt * 2).toFixed(2)}deg) rotateY(${((x - 0.5) * maxTilt * 2).toFixed(2)}deg) translateZ(6px)`;
    el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    if (innerRef.current) innerRef.current.style.transform = '';
  };

  return (
    <div className="tilt-card-wrap" onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <div ref={innerRef} className={`tilt-card-inner ${className}`} style={style}>
        {children}
        <span className="tilt-glare" aria-hidden="true" />
      </div>
    </div>
  );
}

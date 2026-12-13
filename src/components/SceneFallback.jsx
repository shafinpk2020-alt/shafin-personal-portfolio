import React from 'react';
import TechIcon from './TechIcon';

/** Shown where WebGL is unavailable: logo tiles standing on a CSS-perspective floor. */
export default function SceneFallback({ icons = [] }) {
  return (
    <div className="scene-fallback">
      <div className="fb-floor" />
      <div className="fb-row">
        {icons.map((name) => (
          <span key={name} className="fb-tile">
            <TechIcon name={name} size={34} />
          </span>
        ))}
      </div>
    </div>
  );
}

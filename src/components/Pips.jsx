import React from 'react';

/** Self-rating out of five. */
export default function Pips({ score }) {
  return (
    <span className="pips" role="img" aria-label={`Self-rated ${score} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= score ? 'on' : ''} />
      ))}
    </span>
  );
}

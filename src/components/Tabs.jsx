import React from 'react';

/** Segmented filter. `items` is [{ key, label, icon? }]. */
export default function Tabs({ items, value, onChange, label }) {
  return (
    <div className="filter-bar" role="group" aria-label={label}>
      {items.map(({ key, label: text, icon: Icon }) => (
        <button
          key={key}
          type="button"
          aria-pressed={value === key}
          onClick={() => onChange(key)}
          className={`filter-tab${value === key ? ' is-active-sec' : ''}`}
        >
          {Icon && <Icon size={15} />}
          {text}
        </button>
      ))}
    </div>
  );
}

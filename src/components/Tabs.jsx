import React, { useId } from 'react';
import { motion } from 'framer-motion';

/** Segmented filter. `items` is [{ key, label, icon? }]. */
export default function Tabs({ items, value, onChange, label }) {
  const pill = useId();
  return (
    <motion.div layoutScroll className="filter-bar" role="group" aria-label={label}>
      {items.map(({ key, label: text, icon: Icon }) => (
        <button
          key={key}
          type="button"
          aria-pressed={value === key}
          onClick={() => onChange(key)}
          className={`filter-tab${value === key ? ' is-active' : ''}`}
        >
          {value === key && <motion.span layoutId={pill} className="filter-pill" aria-hidden="true" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
          {Icon && <Icon size={15} />}
          <span>{text}</span>
        </button>
      ))}
    </motion.div>
  );
}

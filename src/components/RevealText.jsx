import React from 'react';
import { motion } from 'framer-motion';

/** Words rise into place from behind a line. The text stays whole for screen readers and copying. */
export default function RevealText({ text, delay = 0, step = 0.05 }) {
  return text.split(' ').map((word, i) => (
    <React.Fragment key={`${word}-${i}`}>
      {i > 0 && ' '}
      <span className="reveal-word">
        <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: delay + i * step, ease: [0.16, 1, 0.3, 1] }}>
          {word}
        </motion.span>
      </span>
    </React.Fragment>
  ));
}

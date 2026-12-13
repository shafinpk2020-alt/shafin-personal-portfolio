import React from 'react';
import { motion } from 'framer-motion';
import { isReduced } from '../lib/motion';

/**
 * Section heading set as extruded metal. Each word swings up into place, and a
 * highlight rolls across the faces as the heading travels through the viewport.
 */
export default function Heading3D({ children, lead, as: Tag = 'h2', id, size = 'lg', align }) {
  const still = isReduced();
  const words = String(children).split(' ');
  return (
    <div className={`heading3d heading3d-${size}${align === 'center' ? ' heading3d-center' : ''}`}>
      <Tag id={id} aria-label={String(children)}>
        {words.map((w, i) => (
          <React.Fragment key={`${w}-${i}`}>
            <motion.span
              className="h3d-word"
              data-w={w}
              aria-hidden="true"
              initial={still ? false : { rotateX: -88, y: '0.35em', opacity: 0 }}
              whileInView={{ rotateX: 0, y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="h3d-face">{w}</span>
            </motion.span>{' '}
          </React.Fragment>
        ))}
      </Tag>
      {lead && <p className="heading3d-lead">{lead}</p>}
    </div>
  );
}

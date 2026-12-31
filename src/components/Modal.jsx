import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useIsPresent } from 'framer-motion';
import { X } from 'lucide-react';

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, iframe, [tabindex="0"]';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Dialog with Escape, backdrop close, focus trap and focus restore.
 * Render it inside <AnimatePresence> so it can animate out.
 */
export default function Modal({ labelledBy, onClose, maxWidth, closeLabel = 'Close', children, className = '' }) {
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const isPresent = useIsPresent();

  // The page is released the moment closing starts, not when the animation ends.
  useEffect(() => {
    if (!isPresent) return undefined;
    const opener = document.activeElement;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    document.body.dataset.modal = 'open';
    panelRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeRef.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const nodes = panelRef.current?.querySelectorAll(FOCUSABLE);
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === panelRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && at === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      root.style.overflow = '';
      delete document.body.dataset.modal;
      window.removeEventListener('keydown', onKeyDown);
      opener?.focus?.({ preventScroll: true });
    };
  }, [isPresent]);

  return createPortal(
    <motion.div
      className={`modal-backdrop${isPresent ? '' : ' is-closing'}`}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <motion.div
        ref={panelRef}
        className={`modal-panel ${className}`}
        style={{ maxWidth }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        initial={{ rotateX: 12, y: 40, transformPerspective: 1200 }}
        animate={{ rotateX: 0, y: 0, transformPerspective: 1200 }}
        exit={{ y: 18, transition: { duration: 0.2, ease: 'easeIn' } }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <button type="button" className="icon-btn modal-close" onClick={onClose} aria-label={closeLabel}>
          <X size={18} />
        </button>
        {children}
      </motion.div>
    </motion.div>,
    document.body
  );
}

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isReduced, useMotionMode } from './motion';

gsap.registerPlugin(ScrollTrigger);

const REVEAL_EASE = 'expo.out';

/**
 * Runs a GSAP setup inside a context scoped to `ref`. Skipped for reduced
 * motion, and reverted on unmount or when the visitor switches animations off,
 * which leaves everything in its normal, visible state.
 */
export function useGsap(ref, setup) {
  const mode = useMotionMode();
  useEffect(() => {
    if (isReduced()) return undefined;
    const ctx = gsap.context(setup, ref);
    return () => ctx.revert();
    // `setup` only reads the DOM, so it does not need to be a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);
}

/**
 * Trigger positions are measured once, but filters, tabs and lazy content change
 * the page height afterwards. Without this, everything below the change would
 * animate at the wrong place, or never appear at all.
 */
export function useScrollRefresh() {
  const mode = useMotionMode();
  useEffect(() => {
    if (isReduced()) return undefined;
    let height = document.body.scrollHeight;
    let timer;
    const observer = new ResizeObserver(() => {
      const next = document.body.scrollHeight;
      if (Math.abs(next - height) < 2) return;
      height = next;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(true), 120);
    });
    observer.observe(document.body);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [mode]);
}

/**
 * Brings a set of elements in once, as a staggered group. Anything already on
 * screen or above it is left alone, so content never flashes out and back in.
 */
export function revealOnce(targets, { from = {}, stagger = 0.07, duration = 0.9, start = 'top 90%' } = {}) {
  const waiting = gsap.utils.toArray(targets).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
  if (!waiting.length) return;
  const hidden = { opacity: 0, y: 36, ...from };
  const shown = Object.fromEntries(Object.keys(hidden).map((k) => [k, k === 'opacity' || k === 'scale' ? 1 : 0]));
  gsap.set(waiting, hidden);
  ScrollTrigger.batch(waiting, {
    start,
    once: true,
    onEnter: (batch) => gsap.to(batch, { ...shown, duration, stagger, ease: REVEAL_EASE, overwrite: true, clearProps: ['transform', ...Object.keys(hidden)].join(',') }),
  });
}

export { gsap, ScrollTrigger };

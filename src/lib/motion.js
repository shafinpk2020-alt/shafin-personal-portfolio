/**
 * Motion preference. Follows the operating system by default; the switch in the
 * navbar overrides it and is remembered. CSS reads `data-motion` on <html>.
 */
const KEY = 'shafin-motion';
const query = window.matchMedia('(prefers-reduced-motion: reduce)');

export function initialMotion() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'full' || saved === 'reduced') return saved;
  } catch {
    // storage unavailable
  }
  return query.matches ? 'reduced' : 'full';
}

export function applyMotion(mode, remember = false) {
  document.documentElement.dataset.motion = mode;
  if (!remember) return;
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // storage unavailable
  }
}

export const isReduced = () => document.documentElement.dataset.motion === 'reduced';

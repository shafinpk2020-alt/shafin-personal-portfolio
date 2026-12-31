import { useSyncExternalStore } from 'react';

/** Tracks a media query, for layouts that need different markup and not just different CSS. */
export function useMedia(query) {
  return useSyncExternalStore(
    (notify) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', notify);
      return () => list.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches
  );
}

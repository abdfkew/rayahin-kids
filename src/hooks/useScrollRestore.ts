import { useEffect } from 'react';

/**
 * Restores the vertical scroll position of a page when the visitor comes back
 * to it (e.g. after watching a work on /watch), instead of jumping to the top.
 * The position is kept in sessionStorage so it survives navigation but not a
 * fresh browser session.
 */
export function useScrollRestore(key: string) {
  useEffect(() => {
    const storageKey = `scroll:${key}`;
    const saved = Number(sessionStorage.getItem(storageKey) ?? '0');

    let frame = 0;
    let attempts = 0;

    if (saved > 0) {
      const tryRestore = () => {
        attempts += 1;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, Math.min(saved, Math.max(maxScroll, 0)));
        // Content (shelves / images) may still be loading — keep trying briefly.
        if (Math.abs(window.scrollY - saved) > 4 && attempts < 40) {
          frame = requestAnimationFrame(tryRestore);
        }
      };
      frame = requestAnimationFrame(tryRestore);
    } else {
      window.scrollTo(0, 0);
    }


    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        sessionStorage.setItem(storageKey, String(window.scrollY));
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      sessionStorage.setItem(storageKey, String(window.scrollY));
    };
  }, [key]);
}

/** Rotates a list by `steps` positions (stable, non-destructive). */
export function rotateList<T>(list: T[], steps: number): T[] {
  if (list.length < 2) return list;
  const offset = ((steps % list.length) + list.length) % list.length;
  if (offset === 0) return list;
  return [...list.slice(offset), ...list.slice(0, offset)];
}

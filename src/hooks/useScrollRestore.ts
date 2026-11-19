import { useLayoutEffect } from 'react';
import { readScrollPosition, writeScrollPosition } from '@/lib/scrollPosition';

/** Positions are scoped to a filter and shelf layout by the caller. */
export function useScrollRestore(key: string) {
  useLayoutEffect(() => {
    const storageKey = `scroll:${key}`;
    window.scrollTo({ top: readScrollPosition(storageKey), behavior: 'instant' });
    let position = window.scrollY;
    let saveFrame = 0;

    const onScroll = () => {
      position = window.scrollY;
      if (saveFrame) return;
      saveFrame = requestAnimationFrame(() => {
        writeScrollPosition(storageKey, position);
        saveFrame = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(saveFrame);
      window.removeEventListener('scroll', onScroll);
      writeScrollPosition(storageKey, position);
    };
  }, [key]);

}

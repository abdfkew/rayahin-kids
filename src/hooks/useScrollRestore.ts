import { useLayoutEffect, useRef } from 'react';
import { readScrollPosition, writeScrollPosition } from '@/lib/scrollPosition';

/** Restores the catalog position once its shelves have finished loading. */
export function useScrollRestore(key: string, ready: boolean) {
  const restore = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const storageKey = `scroll:${key}`;
    let position = readScrollPosition(storageKey);
    let saveFrame = 0;
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (position > 0) {
      restore.current = () => {
        window.scrollTo({ top: position, behavior: 'instant' });
        position = window.scrollY;
        restore.current = null;
      };
    }

    const onScroll = () => {
      if (restore.current) return;
      position = window.scrollY;
      if (saveFrame) return;
      saveFrame = requestAnimationFrame(() => {
        writeScrollPosition(storageKey, position);
        saveFrame = 0;
      });
    };
    const cancelRestore = () => {
      if (!restore.current) return;
      restore.current = null;
      position = window.scrollY;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) {
        cancelRestore();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', cancelRestore, { passive: true });
    window.addEventListener('touchmove', cancelRestore, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      restore.current = null;
      cancelAnimationFrame(saveFrame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', cancelRestore);
      window.removeEventListener('touchmove', cancelRestore);
      window.removeEventListener('keydown', onKeyDown);
      writeScrollPosition(storageKey, position);
    };
  }, [key]);

  useLayoutEffect(() => {
    if (ready) restore.current?.();
  }, [key, ready]);
}

/** Rotates a list by `steps` positions (stable, non-destructive). */
export function rotateList<T>(list: T[], steps: number): T[] {
  if (list.length < 2) return list;
  const offset = ((steps % list.length) + list.length) % list.length;
  if (offset === 0) return list;
  return [...list.slice(offset), ...list.slice(0, offset)];
}

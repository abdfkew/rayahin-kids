import { useEffect, useState } from 'react';

const HALF_HOUR = 30 * 60 * 1000;

/**
 * Returns a counter that increases by 1 every 30 minutes.
 * Used to rotate the order of the shelves' cards so visitors see a fresh
 * arrangement each time they come back.
 */
export function useRotationTick() {
  const [tick, setTick] = useState(() => Math.floor(Date.now() / HALF_HOUR));

  useEffect(() => {
    let timeout: number;

    const schedule = () => {
      const msToNext = HALF_HOUR - (Date.now() % HALF_HOUR) + 50;
      timeout = window.setTimeout(() => {
        setTick(Math.floor(Date.now() / HALF_HOUR));
        schedule();
      }, msToNext);
    };

    schedule();
    return () => window.clearTimeout(timeout);
  }, []);

  return tick;
}

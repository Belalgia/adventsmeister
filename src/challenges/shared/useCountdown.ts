import { useEffect, useRef, useState } from 'react';

const TICK_MS = 250;

/**
 * Countdown for challenges with a time limit.
 *
 * The remaining time is derived from a fixed deadline (not from summed-up ticks), so a phone
 * that throttles timers in the background still ends the attempt at the right moment.
 * `onExpire` is called exactly once. Once `running` becomes false (game won or lost),
 * the clock freezes and never expires.
 */
export function useCountdown(totalMs: number, onExpire: () => void, running = true): number {
  const [deadline] = useState(() => Date.now() + totalMs);
  const [remainingMs, setRemainingMs] = useState(totalMs);
  const onExpireRef = useRef(onExpire);
  const expired = useRef(false);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!running) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, deadline - Date.now());
      setRemainingMs(remaining);
      if (remaining === 0 && !expired.current) {
        expired.current = true;
        window.clearInterval(timer);
        onExpireRef.current();
      }
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [deadline, running]);

  return remainingMs;
}

/** "2:05" */
export function formatClock(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

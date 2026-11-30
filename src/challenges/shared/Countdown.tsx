import { formatClock } from './useCountdown.ts';

const WARNING_MS = 30_000;

/** Remaining time of a timed challenge; turns red in the last 30 seconds. */
export function Countdown({ remainingMs }: { remainingMs: number }) {
  const warning = remainingMs <= WARNING_MS;
  return (
    <span
      className={`challenge-countdown serif ${warning ? 'challenge-countdown--warning' : ''}`}
      role="timer"
      aria-label={`Noch ${formatClock(remainingMs)} Minuten`}
    >
      {formatClock(remainingMs)}
    </span>
  );
}

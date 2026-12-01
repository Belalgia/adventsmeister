import { useEffect, useMemo, useState } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import '../shared/challenge.css';
import './snowCatch.css';
import { SNOW_CATCH_LEVEL as LEVEL } from './snowCatchLevel.ts';
import { fallProgress, planFlakes, swayedX } from './snowCatchLogic.ts';

/** Fange fallende Schneeflocken, bevor sie den Boden berühren. */
export function SnowCatchChallenge({ onSolved, onFailed }: ChallengeProps) {
  const flakes = useMemo(() => planFlakes(LEVEL, createRandom(seedFromClock())), []);
  const [startedAt] = useState(() => Date.now());
  const [elapsedMs, setElapsedMs] = useState(0);
  const [caught, setCaught] = useState<ReadonlySet<number>>(() => new Set());
  const won = caught.size >= LEVEL.target;
  const remainingMs = useCountdown(LEVEL.durationMs, onFailed, !won);
  const running = !won && remainingMs > 0;

  // One animation frame per screen refresh moves the flakes.
  useEffect(() => {
    if (!running) {
      return undefined;
    }
    let frame = 0;
    const tick = () => {
      setElapsedMs(Date.now() - startedAt);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [running, startedAt]);

  useEffect(() => {
    if (won) {
      onSolved();
    }
  }, [won, onSolved]);

  function catchFlake(id: number) {
    if (!running || caught.has(id)) {
      return;
    }
    playSound('tap');
    setCaught((current) => new Set(current).add(id));
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Gefangen: {caught.size} / {LEVEL.target}
        </span>
        <Countdown remainingMs={remainingMs} />
      </div>
      <div className="snow-field challenge-board" aria-label="Schneegestöber">
        {flakes.map((flake) => {
          if (caught.has(flake.id)) {
            return null;
          }
          const progress = fallProgress(flake, elapsedMs);
          if (progress === null) {
            return null;
          }
          return (
            <button
              key={flake.id}
              type="button"
              className="snow-flake"
              style={{
                left: `${swayedX(flake, progress) * 100}%`,
                top: `${progress * 100}%`,
                fontSize: `${30 * flake.scale}px`,
              }}
              onPointerDown={() => catchFlake(flake.id)}
              aria-label="Schneeflocke"
            >
              ❄
            </button>
          );
        })}
        <div className="snow-ground" aria-hidden="true" />
      </div>
    </div>
  );
}

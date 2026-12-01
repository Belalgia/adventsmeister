import type { RandomSource } from '../../core/random.ts';

/**
 * "Schneeflocken fangen": flakes fall from the top; tapping one catches it.
 * The flakes of a round are planned up front (pure data), the view only asks where each one is now.
 */

export interface Flake {
  id: number;
  /** Horizontal position, 0 = left edge, 1 = right edge of the playing field. */
  x: number;
  /** Milliseconds after the start when the flake appears at the top. */
  spawnAt: number;
  /** Milliseconds it needs to fall to the ground. */
  fallMs: number;
  /** Relative size, for variety (0.8 … 1.2). */
  scale: number;
  /** Sideways sway in field widths. */
  sway: number;
}

export interface SnowCatchLevel {
  /** Flakes that have to be caught. */
  target: number;
  /** Flakes that fall in total. */
  flakeCount: number;
  /** Length of the round in milliseconds. */
  durationMs: number;
  /** Fall time of the first flake; later flakes fall faster, down to `fastestFallMs`. */
  slowestFallMs: number;
  fastestFallMs: number;
}

/** Plans all flakes of a round. The last flake lands before the time is up, so every flake is catchable. */
export function planFlakes(level: SnowCatchLevel, random: RandomSource): Flake[] {
  const lastSpawn = level.durationMs - level.fastestFallMs;
  return Array.from({ length: level.flakeCount }, (_, id) => {
    const progress = level.flakeCount === 1 ? 0 : id / (level.flakeCount - 1);
    const jitter = (random() - 0.5) * (lastSpawn / level.flakeCount);
    const spawnAt = Math.min(lastSpawn, Math.max(0, progress * lastSpawn + jitter));
    const fallMs = level.slowestFallMs - (level.slowestFallMs - level.fastestFallMs) * progress;
    return {
      id,
      x: 0.08 + random() * 0.84,
      spawnAt,
      fallMs,
      scale: 0.8 + random() * 0.4,
      sway: (random() - 0.5) * 0.08,
    };
  });
}

/** How far a flake has fallen (0 = top, 1 = ground), or null if it is not in the air at `elapsedMs`. */
export function fallProgress(flake: Flake, elapsedMs: number): number | null {
  const progress = (elapsedMs - flake.spawnAt) / flake.fallMs;
  if (progress < 0 || progress >= 1) {
    return null;
  }
  return progress;
}

/** Horizontal position including the gentle sway. */
export function swayedX(flake: Flake, progress: number): number {
  return flake.x + Math.sin(progress * Math.PI * 2) * flake.sway;
}

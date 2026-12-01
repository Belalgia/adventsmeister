import { shuffle, type RandomSource } from '../../core/random.ts';
import type { ArtName } from '../../domain/types.ts';

export interface ZoomOutRound {
  art: ArtName;
  /** Answer options (art names), the right one among them, in random order. */
  options: ArtName[];
}

export interface ZoomOutLevel {
  rounds: number;
  optionsPerRound: number;
  durationMs: number;
  /** Time the picture needs to zoom out from the detail to the whole drawing. */
  zoomMs: number;
  /** Magnification at the start of a round. */
  startScale: number;
  maxMistakes: number;
}

/** Different pictures for every round, each with distinct wrong options from the same pool. */
export function planRounds(pool: readonly ArtName[], level: ZoomOutLevel, random: RandomSource): ZoomOutRound[] {
  if (pool.length < Math.max(level.rounds, level.optionsPerRound)) {
    throw new Error('The picture pool is too small for this level.');
  }
  return shuffle(pool, random)
    .slice(0, level.rounds)
    .map((art) => {
      const wrong = shuffle(
        pool.filter((other) => other !== art),
        random,
      ).slice(0, level.optionsPerRound - 1);
      return { art, options: shuffle([art, ...wrong], random) };
    });
}

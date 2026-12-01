import { shuffle, type RandomSource } from '../../core/random.ts';

export interface SoundStoryLevel {
  /** Number of noises per round. */
  roundLengths: readonly number[];
  /** Mistakes allowed in total; after a mistake the round is heard again. */
  maxMistakes: number;
  /** Pause from the start of one noise to the start of the next. */
  gapMs: number;
}

/** One story per round: distinct noises in random order. */
export function planStories<T>(pool: readonly T[], level: SoundStoryLevel, random: RandomSource): T[][] {
  return level.roundLengths.map((length) => {
    if (length > pool.length) {
      throw new Error('A story cannot be longer than the number of different noises.');
    }
    return shuffle(pool, random).slice(0, length);
  });
}

export type TapResult = 'continue' | 'roundComplete' | 'mistake';

/** Checks the taps of the current round against its story. */
export function checkTaps<T>(story: readonly T[], taps: readonly T[]): TapResult {
  const index = taps.length - 1;
  if (taps[index] !== story[index]) {
    return 'mistake';
  }
  return taps.length === story.length ? 'roundComplete' : 'continue';
}

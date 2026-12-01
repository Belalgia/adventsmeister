import type { SoundStoryLevel } from './soundStoryLogic.ts';

/** Door 7: three stories of 3, 4 and 5 noises, 2 mistakes allowed. */
export const SOUND_STORY_LEVEL: SoundStoryLevel = {
  roundLengths: [3, 4, 5],
  maxMistakes: 2,
  gapMs: 1_800,
};

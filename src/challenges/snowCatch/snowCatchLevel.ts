import type { SnowCatchLevel } from './snowCatchLogic.ts';

/**
 * Door 1, the warm-up: 25 of 40 flakes in 45 seconds.
 * 15 flakes may slip through, so a calm player makes it; a distracted one does not.
 */
export const SNOW_CATCH_LEVEL: SnowCatchLevel = {
  target: 25,
  flakeCount: 40,
  durationMs: 45_000,
  slowestFallMs: 4_200,
  fastestFallMs: 2_400,
};

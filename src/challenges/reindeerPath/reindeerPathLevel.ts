import type { ReindeerPathLevel } from './reindeerPathLogic.ts';

/** Door 16: 6 × 6 with 7 numbers, 3 minutes. A full path exists (challengeLogic.test.ts). */
export const REINDEER_PATH_LEVEL: ReindeerPathLevel = {
  size: 6,
  checkpoints: [
    { row: 2, column: 3 },
    { row: 3, column: 1 },
    { row: 5, column: 2 },
    { row: 5, column: 5 },
    { row: 2, column: 5 },
    { row: 0, column: 3 },
    { row: 1, column: 1 },
  ],
  timeLimitMs: 3 * 60_000,
};

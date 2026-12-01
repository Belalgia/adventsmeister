/**
 * Door 20: 5 × 5, the knight starts in the top left corner (a full tour exists, challengeLogic.test.ts).
 * Taking jumps back and starting over are free; the clock decides: 4 minutes.
 */
export const KNIGHT_TOUR_LEVEL = {
  size: 5,
  start: { row: 0, column: 0 },
  timeLimitMs: 4 * 60_000,
} as const;

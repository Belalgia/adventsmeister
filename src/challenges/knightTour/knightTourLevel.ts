/**
 * Door 20: 5 × 5, the knight starts in the top left corner (a full tour exists, challengeLogic.test.ts).
 * Taking jumps back is allowed, but only 12 times.
 */
export const KNIGHT_TOUR_LEVEL = {
  size: 5,
  start: { row: 0, column: 0 },
  maxUndos: 12,
} as const;

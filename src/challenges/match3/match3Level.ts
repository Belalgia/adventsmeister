/**
 * Door 10: collect 14 stars in 15 moves on a 7 × 7 board with 5 kinds of pieces.
 * A simple greedy player reaches that in most games (challengeLogic.test.ts), a thoughtful one easily.
 */
export const MATCH3_LEVEL = {
  size: 7,
  kinds: 5,
  /** The kind that has to be collected. */
  targetKind: 0,
  target: 14,
  maxMoves: 15,
} as const;

/** Pieces by kind; the first one is the star to collect. */
export const MATCH3_PIECES = ['⭐', '🔔', '🎄', '🎁', '❄️'] as const;

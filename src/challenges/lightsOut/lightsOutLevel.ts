export interface LightsOutLevel {
  size: number;
  /** The start position is created by pressing these cells, so it is always solvable. */
  startPresses: readonly number[];
  maxMoves: number;
  timeLimitMs?: number;
}

/**
 * Door 13: 4 × 4 like in the adventure, but a different start.
 * The shortest solution has 3 moves (proven by challengeLogic.test.ts), 8 are allowed, 90 seconds.
 */
export const LIGHTS_OUT_LEVEL: LightsOutLevel = {
  size: 4,
  startPresses: [1, 6, 8, 11, 14],
  maxMoves: 8,
  timeLimitMs: 90_000,
};

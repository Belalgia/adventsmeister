export interface LightsOutLevel {
  size: number;
  /** The start position is created by pressing these cells, so it is always solvable. */
  startPresses: readonly number[];
  /** Moves allowed; without it only the clock counts. */
  maxMoves?: number;
  timeLimitMs?: number;
}

/**
 * Door 13: 4 × 4, only against the clock. The start needs 7 presses at best, the most any
 * 4 × 4 position can need (proven by challengeLogic.test.ts). 2 minutes.
 */
export const LIGHTS_OUT_LEVEL: LightsOutLevel = {
  size: 4,
  startPresses: [0, 1, 3, 4, 5, 8, 11],
  timeLimitMs: 2 * 60_000,
};

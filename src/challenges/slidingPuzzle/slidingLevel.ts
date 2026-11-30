import type { Tiles } from './slidingLogic.ts';

export const SLIDING_SIZE = 3;

/** Fixed start, so every player gets the same puzzle. Solvable in 12 moves (proven by test). */
export const SLIDING_START: Tiles = [5, 1, 3, 4, 0, 2, 7, 8, 6];

/** Generous limit: more than three times the optimum, but no endless trial and error. */
export const SLIDING_MAX_MOVES = 40;

export const LIGHTS_OUT_SIZE = 3;

/** The start position is created by pressing these cells, so it is solvable in exactly 3 moves. */
export const LIGHTS_OUT_START_PRESSES: readonly number[] = [0, 4, 8];

/** Moves allowed: twice the optimum. */
export const LIGHTS_OUT_MAX_MOVES = 6;

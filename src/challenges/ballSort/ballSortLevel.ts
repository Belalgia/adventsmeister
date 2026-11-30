import { countInversions } from './ballSortLogic.ts';

export const BALL_SORT_START: readonly number[] = [3, 1, 6, 2, 5, 4];

/** Exactly the minimum: every swap has to fix one wrong pair. */
export const BALL_SORT_MAX_SWAPS = countInversions(BALL_SORT_START);

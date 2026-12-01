import type { Tree } from './treeDecorLogic.ts';

/**
 * Door 15: three trees with 3 broken rules each (rows of 1 to 6 ornaments).
 * The number of mistakes per tree is checked by challengeLogic.test.ts.
 */
export const TREE_DECOR_TREES: readonly Tree[] = [
  ['*', 'rg', 'gcg', 'gbrr', 'rgrbr', 'gbrcbg'],
  ['*', 'gr', 'grg', 'grcg', 'bcrb*', 'grbcbg'],
  ['*', 'gc', 'r*g', 'gccg', 'brgrb', 'gbrcbg'],
];

export const TREE_DECOR_MISTAKES_PER_TREE = 3;
export const TREE_DECOR_MAX_WRONG_TAPS = 2;

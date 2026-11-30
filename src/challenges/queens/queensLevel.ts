import type { QueensLevel } from './queensLogic.ts';

/** 9×9 level with nine regions. Unique solution, proven by queensLogic.test.ts. */
export const QUEENS_LEVEL: QueensLevel = {
  size: 9,
  regions: [
    [4, 4, 4, 1, 2, 2, 2, 2, 0],
    [4, 4, 4, 1, 2, 2, 2, 2, 2],
    [4, 4, 4, 2, 2, 2, 2, 3, 3],
    [4, 4, 4, 4, 4, 4, 4, 3, 3],
    [4, 4, 4, 4, 4, 4, 4, 3, 3],
    [4, 4, 4, 4, 4, 4, 5, 5, 5],
    [6, 4, 4, 4, 4, 4, 4, 4, 5],
    [7, 7, 7, 7, 4, 4, 4, 4, 4],
    [7, 7, 7, 7, 8, 8, 8, 8, 8],
  ],
};

/** Nine clearly distinguishable region colours (no similar shades). */
export const QUEENS_COLORS: readonly string[] = [
  '#EE7B7B',
  '#8AB4F8',
  '#A8D672',
  '#FDD663',
  '#C9A7F5',
  '#7FD6E3',
  '#FFAE5C',
  '#BDBDBD',
  '#D2B48C',
];

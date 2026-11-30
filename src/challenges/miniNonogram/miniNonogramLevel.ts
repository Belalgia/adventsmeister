/** 10×10 picture (a present). Unique solution, proven by challengeLogic.test.ts. */
export const MINI_NONOGRAM_PATTERN: readonly string[] = [
  '..##..##..',
  '...#..#...',
  '....##....',
  '##########',
  '#...##...#',
  '##########',
  '.#..##..#.',
  '.#..##..#.',
  '.#..##..#.',
  '.########.',
];

/** The attempt ends with the third cell painted that does not belong to the picture. */
export const MINI_NONOGRAM_MAX_MISTAKES = 3;

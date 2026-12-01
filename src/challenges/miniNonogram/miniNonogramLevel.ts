export interface MiniNonogramLevel {
  /** The picture, '#' = painted. Unique solution, proven by challengeLogic.test.ts. */
  pattern: readonly string[];
  /** The attempt ends with this many cells painted that do not belong to the picture. */
  maxMistakes: number;
  timeLimitMs?: number;
}

/** Door 20: 10 × 10 picture of a present. */
export const MINI_NONOGRAM_LEVEL: MiniNonogramLevel = {
  pattern: [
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
  ],
  maxMistakes: 3,
};

/**
 * Door 4, the practice run for door 24: a little tree, 7 × 7.
 * Every row and every column holds exactly one block, so every clue is a single number.
 */
export const TREE_NONOGRAM_LEVEL: MiniNonogramLevel = {
  pattern: [
    '...#...',
    '..###..',
    '.#####.',
    '#######',
    '..###..',
    '...#...',
    '...#...',
  ],
  maxMistakes: 3,
  timeLimitMs: 3 * 60_000,
};

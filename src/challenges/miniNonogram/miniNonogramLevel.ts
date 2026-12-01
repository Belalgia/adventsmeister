export interface MiniNonogramLevel {
  /** The picture, '#' = painted. Unique solution, proven by challengeLogic.test.ts. */
  pattern: readonly string[];
  /** The attempt ends with this many cells painted that do not belong to the picture (none: no limit). */
  maxMistakes?: number;
  timeLimitMs?: number;
  /**
   * Simple input: a tap paints a cell, a second tap clears it; no cross marks and no mistake counting.
   * Otherwise a tap cycles empty → painted → cross, and painting a wrong cell counts as a mistake.
   */
  paintOnly?: boolean;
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
 * Only the clock counts: paint freely, the picture is checked by itself.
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
  timeLimitMs: 3 * 60_000,
  paintOnly: true,
};

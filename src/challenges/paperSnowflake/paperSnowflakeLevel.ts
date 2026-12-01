import type { Pattern } from './paperSnowflakeLogic.ts';

/**
 * Door 12: three folded sheets, 5 × 5 quarters, one wrong answer allowed.
 * Every quarter is lopsided on purpose, so the four answers always differ (challengeLogic.test.ts).
 */
export const PAPER_SNOWFLAKE_QUARTERS: readonly Pattern[] = [
  ['#....', '.....', '..#..', '.....', '...##'],
  ['.##..', '.....', '#...#', '#....', '...#.'],
  ['#...#', '..#..', '.#...', '....#', '##...'],
];

export const PAPER_SNOWFLAKE_MAX_MISTAKES = 1;

/**
 * 0 = star, 1 = snowflake, . = empty.
 * Unique solution, proven by takuzuLogic.test.ts.
 */
export const TAKUZU_SIZE = 6;

export const TAKUZU_PUZZLE: readonly string[] = [
  '0.01..',
  '.0....',
  '..1..1',
  '1..11.',
  '.0..1.',
  '1..1.0',
];

export const TAKUZU_SOLUTION: readonly string[] = [
  '010101',
  '101010',
  '011001',
  '100110',
  '001011',
  '110100',
];

/** Time for one attempt: 3 minutes. */
export const TAKUZU_TIME_LIMIT_MS = 3 * 60 * 1000;

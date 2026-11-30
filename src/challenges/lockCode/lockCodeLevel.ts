import type { LockHint } from './lockCodeLogic.ts';

export const LOCK_CODE_LENGTH = 3;
export const LOCK_CODE_ATTEMPTS = 3;

/** Unique solution, proven by lockCodeLogic.test.ts. */
export const LOCK_CODE_HINTS: readonly LockHint[] = [
  { code: '682', rightPlace: 1, wrongPlace: 0 },
  { code: '614', rightPlace: 0, wrongPlace: 1 },
  { code: '206', rightPlace: 0, wrongPlace: 2 },
  { code: '738', rightPlace: 0, wrongPlace: 0 },
  { code: '780', rightPlace: 0, wrongPlace: 1 },
];

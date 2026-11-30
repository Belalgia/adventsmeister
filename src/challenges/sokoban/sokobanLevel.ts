/** The level of the calendar. Proven solvable by sokobanLogic.test.ts. */
export const SOKOBAN_LEVEL: readonly string[] = [
  '#######',
  '#  .  #',
  '# $#$ #',
  '#  @  #',
  '#  .  #',
  '#######',
];

/**
 * Steps allowed, undone steps included. The level needs 17 (proven by test),
 * so there is room to undo a few mistakes, but not for aimless pushing.
 */
export const SOKOBAN_MAX_STEPS = 35;

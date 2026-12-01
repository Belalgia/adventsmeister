import type { SnowballCourse } from './snowballLogic.ts';

/**
 * Door 14: 9 gates, about 12 seconds per run, 3 tries.
 * The gates get narrower while the ball gets bigger. Every gate can be reached in time
 * from the middle of the one before (challengeLogic.test.ts).
 */
export const SNOWBALL_COURSE: SnowballCourse = {
  gates: [
    { at: 1.8, center: 0.5, width: 0.4 },
    { at: 3.1, center: 0.24, width: 0.38 },
    { at: 4.4, center: 0.7, width: 0.36 },
    { at: 5.6, center: 0.32, width: 0.34 },
    { at: 6.8, center: 0.74, width: 0.32 },
    { at: 8, center: 0.4, width: 0.31 },
    { at: 9.2, center: 0.68, width: 0.3 },
    { at: 10.4, center: 0.27, width: 0.29 },
    { at: 11.6, center: 0.6, width: 0.28 },
  ],
  speed: 1.05,
  lateralSpeed: 0.75,
  startRadius: 0.035,
  growth: 0.0055,
  tries: 3,
};

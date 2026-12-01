import type { ZoomOutLevel } from '../zoomOut/zoomOutLogic.ts';

/** Door 9: 4 frozen pictures in 75 seconds, 1 wrong guess allowed. */
export const FROST_LEVEL = {
  rounds: 4,
  optionsPerRound: 4,
  durationMs: 75_000,
  maxMistakes: 1,
  /** Radius of the finger, in parts of the picture width. */
  fingerRadius: 0.06,
  /** Radius of one blast of the hair dryer. */
  dryerRadius: 0.22,
  /** Hair dryer blasts per picture. */
  dryerUses: 2,
  /** Every tick the frost grows back a little (alpha of one new frost layer). */
  regrowAlpha: 0.035,
  regrowEveryMs: 120,
} as const;

/** The round planner of the zoom-out game works here too: different pictures, distinct options. */
export const FROST_PLAN: ZoomOutLevel = {
  rounds: FROST_LEVEL.rounds,
  optionsPerRound: FROST_LEVEL.optionsPerRound,
  durationMs: FROST_LEVEL.durationMs,
  zoomMs: 0,
  startScale: 1,
  maxMistakes: FROST_LEVEL.maxMistakes,
};

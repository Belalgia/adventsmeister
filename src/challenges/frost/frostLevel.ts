import type { ZoomOutLevel } from '../zoomOut/zoomOutLogic.ts';

/**
 * Door 9: 4 frozen pictures in 75 seconds, 1 wrong guess allowed.
 * The window is frozen in many layers: the finger has to rub hard and fast, the hair dryer melts a hole at once.
 */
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
  /** One finger stroke only thins the ice: about a dozen strokes over the same spot to see through. */
  fingerStrength: 0.12,
  /** The ice grows back fast: a cleared spot is frozen again after about a second and a half. */
  regrowAlpha: 0.07,
  regrowEveryMs: 100,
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

import type { ZoomOutLevel } from './zoomOutLogic.ts';

/**
 * Door 3: 6 pictures in 60 seconds. Every picture zooms out over 8 seconds,
 * so waiting for the whole picture every time is just too slow: guess early.
 */
export const ZOOM_OUT_LEVEL: ZoomOutLevel = {
  rounds: 6,
  optionsPerRound: 4,
  durationMs: 60_000,
  zoomMs: 8_000,
  startScale: 4,
  maxMistakes: 1,
};

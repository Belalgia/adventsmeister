import type { MirrorBeamLevel } from './mirrorBeamLogic.ts';

/**
 * Door 6: 6 × 6 board, 15 mirrors. At least 5 flips are needed (proven by challengeLogic.test.ts),
 * 7 are allowed: flipping at random runs out quickly.
 */
export const MIRROR_BEAM_LEVEL: MirrorBeamLevel = {
  board: [
    '\\.//./',
    '\\\\....',
    '//.\\#.',
    '.\\.../',
    './/...',
    './*#..',
  ],
  entryRow: 2,
  maxFlips: 7,
};

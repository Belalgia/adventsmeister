import type { QueensLevel } from './queensLogic.ts';

/**
 * 9×9 level with nine regions, solution (column per row): 6, 0, 8, 1, 3, 5, 2, 7, 4.
 * Unique solution, proven by challengeLogic.test.ts. Harder than a level that falls apart
 * by filling in single cells: it needs the "region fits into one row/column" idea.
 */
export const QUEENS_LEVEL: QueensLevel = {
  size: 9,
  regions: [
    [1, 1, 4, 4, 4, 0, 0, 0, 0],
    [1, 3, 4, 4, 4, 4, 2, 2, 2],
    [1, 3, 3, 4, 4, 4, 4, 4, 2],
    [6, 3, 4, 4, 4, 5, 5, 5, 5],
    [6, 4, 4, 4, 5, 5, 5, 7, 5],
    [6, 4, 6, 7, 5, 5, 7, 7, 5],
    [6, 6, 6, 7, 7, 7, 7, 7, 5],
    [6, 7, 7, 7, 7, 8, 8, 7, 5],
    [6, 7, 7, 8, 8, 8, 7, 7, 7],
  ],
};

export interface RegionColor {
  fill: string;
  /** Colour of the X marks on this region, chosen for contrast. */
  ink: string;
}

/**
 * Nine light Christmas colours (round 2: lighter, so the grid, the X marks and the red hats stand out).
 * Each is a pale version of the validated palette and still clearly different from the others.
 * All take dark ink.
 */
const INK = '#2A1810';
export const QUEENS_COLORS: readonly RegionColor[] = [
  { fill: '#EE9A9C', ink: INK }, // Weihnachtsrot, hell
  { fill: '#86C2A4', ink: INK }, // Tannengrün, hell
  { fill: '#F5D480', ink: INK }, // Gold, hell
  { fill: '#FFF7E3', ink: INK }, // Creme
  { fill: '#98ABD8', ink: INK }, // Nachtblau, hell
  { fill: '#D2E6F8', ink: INK }, // Eisblau
  { fill: '#D2A47C', ink: INK }, // Zimtbraun, hell
  { fill: '#C6E59C', ink: INK }, // Mistelgrün, hell
  { fill: '#CBA6D8', ink: INK }, // Beerenviolett, hell
];

/** Time for one attempt: 3 minutes. */
export const QUEENS_TIME_LIMIT_MS = 3 * 60 * 1000;

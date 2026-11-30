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
 * Nine Christmas colours, based on the calendar palette, each clearly distinguishable
 * (validated 30.11.2026).
 */
export const QUEENS_COLORS: readonly RegionColor[] = [
  { fill: '#A8262B', ink: '#F3E9D2' }, // Weihnachtsrot
  { fill: '#1E5A43', ink: '#F3E9D2' }, // Tannengrün
  { fill: '#E2B04A', ink: '#3A1E12' }, // Gold
  { fill: '#EFE3C8', ink: '#3A1E12' }, // Creme
  { fill: '#2B3F6B', ink: '#F3E9D2' }, // Nachtblau
  { fill: '#A9C6E8', ink: '#1C2B44' }, // Eisblau
  { fill: '#7A4A2A', ink: '#F3E9D2' }, // Zimtbraun
  { fill: '#8DBF5A', ink: '#1F3310' }, // Mistelgrün
  { fill: '#6E3A7A', ink: '#F3E9D2' }, // Beerenviolett
];

/** Time for one attempt: 3 minutes. */
export const QUEENS_TIME_LIMIT_MS = 3 * 60 * 1000;

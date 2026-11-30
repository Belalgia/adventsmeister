import { cluesOf, formatClue, gridFromPattern } from '../core/nonogram/nonogram.ts';
import type { Reward } from '../domain/types.ts';

/**
 * The picture behind door 24: a padlock, 12 rows × 11 columns.
 * 12 row clues + 11 column clues = 23 fragments, one behind each of the doors 1–23.
 * Uniquely solvable, proven by content.test.ts.
 */
export const FINALE_PATTERN: readonly string[] = [
  '...#####...',
  '..##...##..',
  '..#.....#..',
  '..#.....#..',
  '###########',
  '###########',
  '#####.#####',
  '####...####',
  '#####.#####',
  '#####.#####',
  '###########',
  '###########',
];

export const FINALE_ROWS = FINALE_PATTERN.length;
export const FINALE_COLUMNS = FINALE_PATTERN[0]?.length ?? 0;

/** Accepted names for the picture (compared after normalisation, e.g. ä → ae). */
export const FINALE_ANSWERS: readonly string[] = [
  'Schloss',
  'Vorhängeschloss',
  'Vorhangschloss',
  'Zahlenschloss',
  'ein Schloss',
];

export const rowLabel = (row: number): string => `Z${row + 1}`;
export const columnLabel = (column: number): string => `S${column + 1}`;

const clues = cluesOf(gridFromPattern(FINALE_PATTERN));

/** Clue per label, e.g. "Z2" → "2 2". */
export const FINALE_CLUES: ReadonlyMap<string, string> = new Map([
  ...clues.rows.map((clue, row): [string, string] => [rowLabel(row), formatClue(clue)]),
  ...clues.columns.map((clue, column): [string, string] => [columnLabel(column), formatClue(clue)]),
]);

/** The reward of a door: the clue of one row or column, e.g. fragment("Z2") → "Z2: 2 2". */
export function fragment(label: string): Reward {
  const clue = FINALE_CLUES.get(label);
  if (clue === undefined) {
    throw new Error(`Unknown fragment label "${label}".`);
  }
  return { kind: 'fragment', label, text: `${label}: ${clue}` };
}

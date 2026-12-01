import { cluesOf, formatClue, gridFromPattern } from '../core/nonogram/nonogram.ts';
import type { Reward } from '../domain/types.ts';

/**
 * The picture behind door 24: a Christmas tree with a star, garlands and a trunk, 20 × 20.
 * 20 row clues + 20 column clues = 40 fragments, handed out behind the doors 1–23
 * (harder doors give more, see src/content/doors.ts). Uniquely solvable, proven by content.test.ts.
 *
 * The board of door 24 shows only the labels Z1–Z20 and S1–S20. The player writes the
 * fragments down herself and finds out on her own how to use them.
 */
export const FINALE_PATTERN: readonly string[] = [
  '.........##.........',
  '........####........',
  '.........##.........',
  '.........##.........',
  '........####........',
  '.......##..##.......',
  '......########......',
  '.....##..##..##.....',
  '....############....',
  '...##...####...##...',
  '...##############...',
  '..##..##....##..##..',
  '.##################.',
  '.##....######....##.',
  '####################',
  '##...####..####...##',
  '####################',
  '........####........',
  '........####........',
  '........####........',
];

export const FINALE_ROWS = FINALE_PATTERN.length;
export const FINALE_COLUMNS = FINALE_PATTERN[0]?.length ?? 0;

/**
 * Accepted names for the picture (compared after normalisation, e.g. ä → ae).
 * Not "Tannenbaum": with star and garlands it is clearly a decorated Christmas tree.
 */
export const FINALE_ANSWERS: readonly string[] = ['Weihnachtsbaum', 'ein Weihnachtsbaum'];

export const rowLabel = (row: number): string => `Z${row + 1}`;
export const columnLabel = (column: number): string => `S${column + 1}`;

const clues = cluesOf(gridFromPattern(FINALE_PATTERN));

/** Clue per label, e.g. "Z10" → "2 4 2". */
export const FINALE_CLUES: ReadonlyMap<string, string> = new Map([
  ...clues.rows.map((clue, row): [string, string] => [rowLabel(row), formatClue(clue)]),
  ...clues.columns.map((clue, column): [string, string] => [columnLabel(column), formatClue(clue)]),
]);

/**
 * The reward of a door: the clues of one or more rows and columns, one per line,
 * e.g. fragments("Z5", "S9") → "Z5: 4\nS9: 1 3 3 8".
 */
export function fragments(...labels: string[]): Reward {
  if (labels.length === 0) {
    throw new Error('A fragment reward needs at least one label.');
  }
  const lines = labels.map((label) => {
    const clue = FINALE_CLUES.get(label);
    if (clue === undefined) {
      throw new Error(`Unknown fragment label "${label}".`);
    }
    return `${label}: ${clue}`;
  });
  return { kind: 'fragment', labels, text: lines.join('\n') };
}

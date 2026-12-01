/**
 * "Der Weihnachtskrimi": suspects make statements; exactly one of them lies.
 * The truth table lists for every suspect as possible thief whether each statement would be true.
 * Only one column has exactly one false statement: that column names the thief.
 */

export type Statement =
  /** "X war es." */
  | { kind: 'did'; suspect: number }
  /** "X war es nicht." (X can be the speaker: "Ich war es nicht.") */
  | { kind: 'didNot'; suspect: number }
  /** "X lügt." – X's own statement must be one of the two kinds above. */
  | { kind: 'lies'; suspect: number };

export interface MysteryCase {
  suspects: readonly string[];
  /** statements[i] is said by suspects[i]. */
  statements: readonly Statement[];
  timeLimitMs: number;
  /** "Prüfen" presses allowed for the table. */
  maxChecks: number;
}

export function isTrue(mystery: MysteryCase, statement: Statement, thief: number): boolean {
  switch (statement.kind) {
    case 'did':
      return thief === statement.suspect;
    case 'didNot':
      return thief !== statement.suspect;
    case 'lies': {
      const target = mystery.statements[statement.suspect];
      if (!target || target.kind === 'lies') {
        throw new Error('"lügt" may only point at a plain statement.');
      }
      return !isTrue(mystery, target, thief);
    }
  }
}

/** table[statement][thief] = is the statement true if this suspect is the thief? */
export function truthTable(mystery: MysteryCase): boolean[][] {
  return mystery.statements.map((statement) => mystery.suspects.map((_, thief) => isTrue(mystery, statement, thief)));
}

/** All suspects for whom exactly one statement is false. A good case has exactly one. */
export function possibleThieves(mystery: MysteryCase): number[] {
  const table = truthTable(mystery);
  return mystery.suspects
    .map((_, thief) => thief)
    .filter((thief) => table.filter((row) => row[thief] === false).length === 1);
}

export type CellEntry = 'true' | 'false' | null;

/** Number of table cells that are empty or wrong. */
export function wrongCells(mystery: MysteryCase, entries: readonly (readonly CellEntry[])[]): number {
  const table = truthTable(mystery);
  let wrong = 0;
  table.forEach((row, statement) =>
    row.forEach((value, thief) => {
      const entry = entries[statement]?.[thief] ?? null;
      if (entry === null || (entry === 'true') !== value) {
        wrong += 1;
      }
    }),
  );
  return wrong;
}

export function statementText(mystery: MysteryCase, speaker: number): string {
  const statement = mystery.statements[speaker];
  if (!statement) {
    return '';
  }
  const name = mystery.suspects[statement.suspect] ?? '';
  switch (statement.kind) {
    case 'did':
      return `„${name} war es.“`;
    case 'didNot':
      return statement.suspect === speaker ? '„Ich war es nicht.“' : `„${name} war es nicht.“`;
    case 'lies':
      return `„${name} lügt.“`;
  }
}

/**
 * Nonogram helpers: derive clues from a solution and count solutions for given clues.
 * The solver is used by tests to guarantee that every nonogram in the calendar is uniquely solvable.
 */

export type Line = readonly boolean[];
export type Grid = readonly Line[];

export interface NonogramClues {
  rows: number[][];
  columns: number[][];
}

export function lineClue(line: Line): number[] {
  const clue: number[] = [];
  let run = 0;
  line.forEach((filled) => {
    if (filled) {
      run += 1;
    } else if (run > 0) {
      clue.push(run);
      run = 0;
    }
  });
  if (run > 0) {
    clue.push(run);
  }
  return clue;
}

export function gridFromPattern(pattern: readonly string[]): boolean[][] {
  return pattern.map((row) => Array.from(row, (char) => char === '#'));
}

export function cluesOf(grid: Grid): NonogramClues {
  const columnCount = grid[0]?.length ?? 0;
  const columns = Array.from({ length: columnCount }, (_, column) =>
    lineClue(grid.map((row) => row[column] ?? false)),
  );
  return { rows: grid.map(lineClue), columns };
}

/** All fillings of a line of the given length that match the clue. */
function linePlacements(clue: readonly number[], length: number): boolean[][] {
  const results: boolean[][] = [];

  function place(clueIndex: number, start: number, current: boolean[]): void {
    if (clueIndex === clue.length) {
      results.push(current.concat(Array<boolean>(length - current.length).fill(false)));
      return;
    }
    const block = clue[clueIndex] ?? 0;
    const remaining = clue.slice(clueIndex + 1).reduce((sum, value) => sum + value + 1, 0);
    for (let position = start; position + block + remaining <= length; position += 1) {
      const next = current.concat(
        Array<boolean>(position - current.length).fill(false),
        Array<boolean>(block).fill(true),
      );
      if (clueIndex < clue.length - 1) {
        next.push(false);
      }
      place(clueIndex + 1, next.length, next);
    }
  }

  place(0, 0, []);
  return results;
}

/**
 * Counts solutions up to `limit` by trying all row placements with column pruning.
 * Fast enough for the small grids used in the calendar (≤ 12×12).
 */
export function countSolutions(clues: NonogramClues, limit = 2): number {
  const rowCount = clues.rows.length;
  const columnCount = clues.columns.length;
  const rowOptions = clues.rows.map((clue) => linePlacements(clue, columnCount));
  const columnOptions = clues.columns.map((clue) => linePlacements(clue, rowCount));
  const chosen: boolean[][] = [];
  let found = 0;

  function columnsStillPossible(): boolean {
    const depth = chosen.length;
    for (let column = 0; column < columnCount; column += 1) {
      const prefix = chosen.map((row) => row[column] ?? false);
      const options = columnOptions[column] ?? [];
      const possible = options.some((option) =>
        prefix.every((value, index) => option[index] === value),
      );
      if (!possible || depth > rowCount) {
        return false;
      }
    }
    return true;
  }

  function search(rowIndex: number): void {
    if (found >= limit) {
      return;
    }
    if (rowIndex === rowCount) {
      found += 1;
      return;
    }
    for (const option of rowOptions[rowIndex] ?? []) {
      chosen.push(option);
      if (columnsStillPossible()) {
        search(rowIndex + 1);
      }
      chosen.pop();
    }
  }

  search(0);
  return found;
}

export function formatClue(clue: readonly number[]): string {
  return clue.length === 0 ? '0' : clue.join(' ');
}

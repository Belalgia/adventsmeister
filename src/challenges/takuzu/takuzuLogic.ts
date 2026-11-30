/**
 * Takuzu ("Sterne und Schneeflocken"), a binary logic puzzle:
 * - every row and column holds the same number of stars and snowflakes,
 * - never more than two equal symbols next to each other,
 * - (classic rule) all rows are different and all columns are different.
 * Cells: 0 = star, 1 = snowflake, null = empty.
 */

export type TakuzuCell = 0 | 1 | null;
export type TakuzuGrid = TakuzuCell[];

function lineOf(grid: TakuzuGrid, size: number, index: number, isRow: boolean): TakuzuCell[] {
  return Array.from({ length: size }, (_, offset) =>
    grid[isRow ? index * size + offset : offset * size + index] ?? null,
  );
}

function lineIsValidSoFar(line: readonly TakuzuCell[]): boolean {
  const half = line.length / 2;
  const stars = line.filter((cell) => cell === 0).length;
  const flakes = line.filter((cell) => cell === 1).length;
  if (stars > half || flakes > half) {
    return false;
  }
  for (let index = 2; index < line.length; index += 1) {
    const value = line[index];
    if (value !== null && value === line[index - 1] && value === line[index - 2]) {
      return false;
    }
  }
  return true;
}

function linesAreUnique(lines: readonly TakuzuCell[][]): boolean {
  const complete = lines.filter((line) => line.every((cell) => cell !== null)).map((line) => line.join(''));
  return new Set(complete).size === complete.length;
}

export function isValidSoFar(grid: TakuzuGrid, size: number): boolean {
  const rows = Array.from({ length: size }, (_, index) => lineOf(grid, size, index, true));
  const columns = Array.from({ length: size }, (_, index) => lineOf(grid, size, index, false));
  return (
    rows.every(lineIsValidSoFar) &&
    columns.every(lineIsValidSoFar) &&
    linesAreUnique(rows) &&
    linesAreUnique(columns)
  );
}

export function isTakuzuSolved(grid: TakuzuGrid, size: number): boolean {
  return grid.every((cell) => cell !== null) && isValidSoFar(grid, size);
}

/** Counts solutions up to `limit` (backtracking). Used by tests to guarantee a unique puzzle. */
export function countTakuzuSolutions(givens: TakuzuGrid, size: number, limit = 2): number {
  const grid = [...givens];
  let found = 0;
  function search(index: number): void {
    if (found >= limit) {
      return;
    }
    if (index === grid.length) {
      found += 1;
      return;
    }
    if (grid[index] !== null) {
      search(index + 1);
      return;
    }
    for (const value of [0, 1] as const) {
      grid[index] = value;
      if (isValidSoFar(grid, size)) {
        search(index + 1);
      }
    }
    grid[index] = null;
  }
  if (isValidSoFar(grid, size)) {
    search(0);
  }
  return found;
}

export function parseTakuzu(rows: readonly string[]): TakuzuGrid {
  return rows.flatMap((row) =>
    Array.from(row, (char): TakuzuCell => (char === '0' ? 0 : char === '1' ? 1 : null)),
  );
}

/**
 * Queens: exactly one crown per row, per column and per coloured region;
 * crowns never touch each other, not even diagonally.
 */

export type QueensCell = 'empty' | 'mark' | 'crown';

export interface QueensLevel {
  size: number;
  /** Region id per cell, row by row. */
  regions: readonly (readonly number[])[];
}

export type QueensCheck =
  | { ok: true }
  | { ok: false; reason: 'count' | 'line' | 'region' | 'touch' };

export function crownsOf(cells: readonly QueensCell[], size: number): { row: number; column: number }[] {
  return cells.flatMap((cell, index) =>
    cell === 'crown' ? [{ row: Math.floor(index / size), column: index % size }] : [],
  );
}

export function checkQueens(cells: readonly QueensCell[], level: QueensLevel): QueensCheck {
  const crowns = crownsOf(cells, level.size);
  if (crowns.length !== level.size) {
    return { ok: false, reason: 'count' };
  }
  const rows = new Set(crowns.map((crown) => crown.row));
  const columns = new Set(crowns.map((crown) => crown.column));
  if (rows.size !== level.size || columns.size !== level.size) {
    return { ok: false, reason: 'line' };
  }
  const regions = new Set(crowns.map((crown) => level.regions[crown.row]?.[crown.column]));
  if (regions.size !== level.size) {
    return { ok: false, reason: 'region' };
  }
  const touching = crowns.some((a, i) =>
    crowns.some((b, j) => i !== j && Math.abs(a.row - b.row) <= 1 && Math.abs(a.column - b.column) <= 1),
  );
  return touching ? { ok: false, reason: 'touch' } : { ok: true };
}

/** Single tap: X on an empty cell, removes an X, removes a crown. */
export function singleTap(cell: QueensCell): QueensCell {
  return cell === 'empty' ? 'mark' : 'empty';
}

/**
 * Double tap: the first tap of the pair has already been applied (instant feedback),
 * so the result is decided from the state before that first tap.
 */
export function doubleTap(stateBeforeFirstTap: QueensCell): QueensCell {
  return stateBeforeFirstTap === 'crown' ? 'empty' : 'crown';
}

/** Swiping only adds X marks on empty cells; it never removes anything. */
export function swipeMark(cell: QueensCell): QueensCell {
  return cell === 'empty' ? 'mark' : cell;
}

/** Counts solutions up to `limit`. Used by tests to guarantee a unique puzzle. */
export function countQueensSolutions(level: QueensLevel, limit = 2): number {
  const { size, regions } = level;
  let found = 0;
  function place(row: number, usedColumns: Set<number>, usedRegions: Set<number>, previousColumn: number | null): void {
    if (found >= limit) return;
    if (row === size) {
      found += 1;
      return;
    }
    for (let column = 0; column < size; column += 1) {
      const region = regions[row]?.[column] ?? -1;
      if (usedColumns.has(column) || usedRegions.has(region)) continue;
      if (previousColumn !== null && Math.abs(column - previousColumn) <= 1) continue;
      usedColumns.add(column);
      usedRegions.add(region);
      place(row + 1, usedColumns, usedRegions, column);
      usedColumns.delete(column);
      usedRegions.delete(region);
    }
  }
  place(0, new Set(), new Set(), null);
  return found;
}

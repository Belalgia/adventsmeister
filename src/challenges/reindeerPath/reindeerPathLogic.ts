/**
 * "Rentierpfad" (known as Zip): draw one path through every field of the grid.
 * The numbered fields must be visited in order, starting at 1 and ending at the highest number.
 */

export interface Cell {
  row: number;
  column: number;
}

export interface ReindeerPathLevel {
  size: number;
  /** Numbered fields; checkpoints[0] is number 1. */
  checkpoints: readonly Cell[];
  timeLimitMs: number;
}

export const sameCell = (a: Cell, b: Cell) => a.row === b.row && a.column === b.column;

export function checkpointNumber(level: ReindeerPathLevel, cell: Cell): number | null {
  const index = level.checkpoints.findIndex((checkpoint) => sameCell(checkpoint, cell));
  return index === -1 ? null : index + 1;
}

/** How many numbers the path has passed so far. */
function numbersPassed(level: ReindeerPathLevel, path: readonly Cell[]): number {
  return path.filter((cell) => checkpointNumber(level, cell) !== null).length;
}

/** Can the path go on to `cell`? Neighbour of the end, not visited yet, and numbers only in order. */
export function canExtend(level: ReindeerPathLevel, path: readonly Cell[], cell: Cell): boolean {
  const end = path[path.length - 1];
  if (!end) {
    return sameCell(cell, level.checkpoints[0] ?? cell);
  }
  const isNeighbour = Math.abs(end.row - cell.row) + Math.abs(end.column - cell.column) === 1;
  const inside = cell.row >= 0 && cell.column >= 0 && cell.row < level.size && cell.column < level.size;
  if (!isNeighbour || !inside || path.some((visited) => sameCell(visited, cell))) {
    return false;
  }
  const number = checkpointNumber(level, cell);
  return number === null || number === numbersPassed(level, path) + 1;
}

/** Every field visited, all numbers in order, and the path ends on the last number. */
export function isComplete(level: ReindeerPathLevel, path: readonly Cell[]): boolean {
  const last = level.checkpoints[level.checkpoints.length - 1];
  const end = path[path.length - 1];
  return (
    path.length === level.size * level.size &&
    numbersPassed(level, path) === level.checkpoints.length &&
    last !== undefined &&
    end !== undefined &&
    sameCell(end, last)
  );
}

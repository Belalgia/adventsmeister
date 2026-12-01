/**
 * "Springertour": a knight jumps over a board like in chess (two fields straight, one to the side)
 * and has to land on every field exactly once.
 */

export interface Square {
  row: number;
  column: number;
}

const JUMPS: readonly [number, number][] = [
  [-2, -1],
  [-2, 1],
  [-1, -2],
  [-1, 2],
  [1, -2],
  [1, 2],
  [2, -1],
  [2, 1],
];

export const sameSquare = (a: Square, b: Square) => a.row === b.row && a.column === b.column;

export function isKnightJump(from: Square, to: Square): boolean {
  const rows = Math.abs(from.row - to.row);
  const columns = Math.abs(from.column - to.column);
  return (rows === 1 && columns === 2) || (rows === 2 && columns === 1);
}

/** Fields the knight can jump to from the end of the tour. */
export function nextJumps(size: number, tour: readonly Square[]): Square[] {
  const end = tour[tour.length - 1];
  if (!end) {
    return [];
  }
  return JUMPS.map(([rows, columns]) => ({ row: end.row + rows, column: end.column + columns })).filter(
    (square) =>
      square.row >= 0 &&
      square.column >= 0 &&
      square.row < size &&
      square.column < size &&
      !tour.some((visited) => sameSquare(visited, square)),
  );
}

/** Finds a complete tour from `start` (Warnsdorff's rule with backtracking), or null. */
export function findTour(size: number, start: Square): Square[] | null {
  const tour: Square[] = [start];
  const extend = (): boolean => {
    if (tour.length === size * size) {
      return true;
    }
    // Try the field with the fewest onward jumps first: it would be lost otherwise.
    const options = nextJumps(size, tour).sort(
      (a, b) => nextJumps(size, [...tour, a]).length - nextJumps(size, [...tour, b]).length,
    );
    for (const option of options) {
      tour.push(option);
      if (extend()) {
        return true;
      }
      tour.pop();
    }
    return false;
  };
  return extend() ? tour : null;
}

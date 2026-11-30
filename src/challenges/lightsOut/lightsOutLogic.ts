/** Lights Out: tapping a light toggles it and its orthogonal neighbours. Goal: all lights off. */

export type LightsGrid = boolean[];

export function toggleAt(grid: LightsGrid, size: number, index: number): LightsGrid {
  const row = Math.floor(index / size);
  const column = index % size;
  const targets = new Set<number>([index]);
  if (row > 0) targets.add(index - size);
  if (row < size - 1) targets.add(index + size);
  if (column > 0) targets.add(index - 1);
  if (column < size - 1) targets.add(index + 1);
  return grid.map((on, cellIndex) => (targets.has(cellIndex) ? !on : on));
}

/**
 * Builds a start position by pressing the given cells on an all-off board.
 * This guarantees the puzzle is solvable (pressing the same cells again solves it).
 */
export function createFromPresses(size: number, presses: readonly number[]): LightsGrid {
  return presses.reduce<LightsGrid>(
    (grid, press) => toggleAt(grid, size, press),
    Array<boolean>(size * size).fill(false),
  );
}

export function isAllOff(grid: LightsGrid): boolean {
  return grid.every((on) => !on);
}

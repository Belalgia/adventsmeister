/**
 * Act 4, "Geschenke-Tetris": all presents have to fit into the sled's cargo hold, without gaps.
 * A present is a set of cells; it can be turned in quarter steps and put down anywhere it fits.
 */

export type Shape = readonly (readonly [row: number, column: number])[];

export interface PackingLevel {
  rows: number;
  columns: number;
  presents: readonly { name: string; color: string; shape: Shape }[];
  timeLimitMs: number;
}

/** Moves a shape so that its topmost row and leftmost column are 0. */
export function normalize(shape: Shape): [number, number][] {
  const minRow = Math.min(...shape.map(([row]) => row));
  const minColumn = Math.min(...shape.map(([, column]) => column));
  return shape
    .map(([row, column]): [number, number] => [row - minRow, column - minColumn])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}

/** A quarter turn clockwise. */
export function rotate(shape: Shape): [number, number][] {
  return normalize(shape.map(([row, column]): [number, number] => [column, -row]));
}

export interface Placement {
  present: number;
  shape: Shape;
  row: number;
  column: number;
}

export function cellsOf(placement: Placement): [number, number][] {
  return placement.shape.map(([row, column]) => [row + placement.row, column + placement.column]);
}

/** Inside the hold and not on top of another present. */
export function fits(level: PackingLevel, placements: readonly Placement[], candidate: Placement): boolean {
  const taken = new Set(placements.flatMap((placement) => cellsOf(placement).map(([row, column]) => `${row},${column}`)));
  return cellsOf(candidate).every(
    ([row, column]) => row >= 0 && column >= 0 && row < level.rows && column < level.columns && !taken.has(`${row},${column}`),
  );
}

/** Every present placed: the hold is full (the cells add up exactly). */
export function isPacked(level: PackingLevel, placements: readonly Placement[]): boolean {
  return placements.length === level.presents.length;
}

/**
 * The cell the player taps to put a present down: its leftmost cell in the top row.
 * Tapping a field puts exactly this part of the present there, so the present lands where the finger is.
 */
export function grabCell(shape: Shape): readonly [number, number] {
  return normalize(shape)[0] ?? [0, 0];
}

/** Where the shape's own (0, 0) goes when its grab cell is put on (row, column). */
export function placementAt(present: number, shape: Shape, row: number, column: number): Placement {
  const [grabRow, grabColumn] = grabCell(shape);
  return { present, shape, row: row - grabRow, column: column - grabColumn };
}

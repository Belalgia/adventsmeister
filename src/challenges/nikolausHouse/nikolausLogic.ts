/**
 * "Das ist das Haus vom Nikolaus": draw every line exactly once without lifting the pen.
 * Mathematically an Euler path; it only exists when starting at one of the two bottom corners.
 */

export interface Point {
  x: number;
  y: number;
}

export const HOUSE_POINTS: readonly Point[] = [
  { x: 0, y: 2 }, // 0 bottom left
  { x: 2, y: 2 }, // 1 bottom right
  { x: 2, y: 1 }, // 2 upper right
  { x: 0, y: 1 }, // 3 upper left
  { x: 1, y: 0 }, // 4 roof
];

export const HOUSE_EDGES: readonly (readonly [number, number])[] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [0, 2],
  [1, 3],
  [3, 4],
  [4, 2],
];

export function edgeKey(a: number, b: number): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

const EDGE_KEYS = new Set(HOUSE_EDGES.map(([a, b]) => edgeKey(a, b)));

export interface DrawingState {
  path: number[];
  used: ReadonlySet<string>;
}

export function emptyDrawing(): DrawingState {
  return { path: [], used: new Set() };
}

export type MoveResult = { ok: true; state: DrawingState } | { ok: false };

export function drawTo(state: DrawingState, point: number): MoveResult {
  const current = state.path[state.path.length - 1];
  if (current === undefined) {
    return { ok: true, state: { path: [point], used: state.used } };
  }
  const key = edgeKey(current, point);
  if (!EDGE_KEYS.has(key) || state.used.has(key)) {
    return { ok: false };
  }
  const used = new Set(state.used);
  used.add(key);
  return { ok: true, state: { path: [...state.path, point], used } };
}

export function isHouseComplete(state: DrawingState): boolean {
  return state.used.size === HOUSE_EDGES.length;
}

/** True when lines are left but none can be drawn from the current point. */
export function isStuck(state: DrawingState): boolean {
  const current = state.path[state.path.length - 1];
  if (current === undefined || isHouseComplete(state)) {
    return false;
  }
  return !HOUSE_EDGES.some(
    ([a, b]) => (a === current || b === current) && !state.used.has(edgeKey(a, b)),
  );
}

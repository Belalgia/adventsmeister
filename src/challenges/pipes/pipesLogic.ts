/**
 * "Rohre drehen": hot cocoa flows in at the top left and has to reach the cup at the bottom right.
 * Tapping a pipe turns it a quarter clockwise.
 *
 * Openings are bit flags: north 1, east 2, south 4, west 8.
 * A straight pipe in rotation 0 is open north and south; a corner is open north and east.
 */

export const NORTH = 1;
export const EAST = 2;
export const SOUTH = 4;
export const WEST = 8;
const SIDES = [NORTH, EAST, SOUTH, WEST] as const;

export type PipeKind = 'straight' | 'corner';

export interface Pipe {
  kind: PipeKind;
  /** Quarter turns clockwise, 0–3. */
  rotation: number;
}

export interface PipesLevel {
  size: number;
  pipes: readonly Pipe[];
  maxTurns: number;
}

const BASE_OPENINGS: Record<PipeKind, number> = { straight: NORTH | SOUTH, corner: NORTH | EAST };
const STEP: Record<number, [number, number]> = { [NORTH]: [-1, 0], [EAST]: [0, 1], [SOUTH]: [1, 0], [WEST]: [0, -1] };
const OPPOSITE: Record<number, number> = { [NORTH]: SOUTH, [SOUTH]: NORTH, [EAST]: WEST, [WEST]: EAST };

export function rotateOpenings(openings: number, quarterTurns: number): number {
  let result = openings;
  for (let turn = 0; turn < quarterTurns % 4; turn += 1) {
    result = ((result << 1) | (result >> 3)) & 15;
  }
  return result;
}

export function openingsOf(pipe: Pipe): number {
  return rotateOpenings(BASE_OPENINGS[pipe.kind], pipe.rotation);
}

export function turn(pipes: readonly Pipe[], index: number): Pipe[] {
  return pipes.map((pipe, pipeIndex) => (pipeIndex === index ? { ...pipe, rotation: (pipe.rotation + 1) % 4 } : pipe));
}

/** Follows the cocoa from the top left (entering from the west). Returns the filled pipes and whether it reaches the cup. */
export function traceFlow(level: Pick<PipesLevel, 'size'>, pipes: readonly Pipe[]): { filled: number[]; reachesCup: boolean } {
  const { size } = level;
  const filled: number[] = [];
  let row = 0;
  let column = 0;
  let entry = WEST;
  for (let guard = 0; guard < size * size; guard += 1) {
    const index = row * size + column;
    const pipe = pipes[index];
    if (!pipe || filled.includes(index)) {
      break;
    }
    const openings = openingsOf(pipe);
    if (!(openings & entry)) {
      break;
    }
    filled.push(index);
    const exit = openings & ~entry;
    if (row === size - 1 && column === size - 1 && exit === EAST) {
      return { filled, reachesCup: true };
    }
    const [rowStep, columnStep] = STEP[exit] ?? [0, 0];
    row += rowStep;
    column += columnStep;
    entry = OPPOSITE[exit] ?? 0;
    if (row < 0 || column < 0 || row >= size || column >= size) {
      break;
    }
  }
  return { filled, reachesCup: false };
}

/** Clockwise quarter turns this pipe needs to connect exactly `needed`, or null if its shape cannot. */
function turnsNeeded(pipe: Pipe, needed: number): number | null {
  let best: number | null = null;
  for (let target = 0; target < 4; target += 1) {
    if (rotateOpenings(BASE_OPENINGS[pipe.kind], target) === needed) {
      const turns = (target - pipe.rotation + 4) % 4;
      best = best === null ? turns : Math.min(best, turns);
    }
  }
  return best;
}

/** Fewest taps that make the cocoa reach the cup (shortest path over "pipe, entry side"). */
export function minimumTurns(level: Pick<PipesLevel, 'size'>, pipes: readonly Pipe[]): number | null {
  const { size } = level;
  const best = new Map<string, number>();
  const queue: { cost: number; row: number; column: number; entry: number }[] = [{ cost: 0, row: 0, column: 0, entry: WEST }];
  while (queue.length > 0) {
    queue.sort((a, b) => a.cost - b.cost);
    const current = queue.shift();
    if (!current) {
      break;
    }
    const key = `${current.row},${current.column},${current.entry}`;
    if (best.has(key)) {
      continue;
    }
    best.set(key, current.cost);
    const pipe = pipes[current.row * size + current.column];
    if (!pipe) {
      continue;
    }
    for (const exit of SIDES) {
      if (exit === current.entry) {
        continue;
      }
      const turns = turnsNeeded(pipe, current.entry | exit);
      if (turns === null) {
        continue;
      }
      if (current.row === size - 1 && current.column === size - 1 && exit === EAST) {
        return current.cost + turns;
      }
      const [rowStep, columnStep] = STEP[exit] ?? [0, 0];
      const row = current.row + rowStep;
      const column = current.column + columnStep;
      if (row >= 0 && column >= 0 && row < size && column < size) {
        queue.push({ cost: current.cost + turns, row, column, entry: OPPOSITE[exit] ?? 0 });
      }
    }
  }
  return null;
}

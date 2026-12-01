/**
 * "Eis-Rutsch-Labyrinth": the sled slides over the ice until it hits a rock or the edge.
 * It can only stop there, or when it slides into the hut. Reach the hut in few moves.
 *
 * Map legend: '.' ice, '#' rock, 'S' start, 'G' hut.
 */

export interface Position {
  row: number;
  column: number;
}

export type Direction = 'up' | 'down' | 'left' | 'right';

const STEP: Record<Direction, Position> = {
  up: { row: -1, column: 0 },
  down: { row: 1, column: 0 },
  left: { row: 0, column: -1 },
  right: { row: 0, column: 1 },
};

export const DIRECTIONS = Object.keys(STEP) as Direction[];

export function find(map: readonly string[], symbol: string): Position {
  const row = map.findIndex((line) => line.includes(symbol));
  return { row, column: map[row]?.indexOf(symbol) ?? -1 };
}

/** Where the sled stops when pushed in `direction`. */
export function slide(map: readonly string[], from: Position, direction: Direction): Position {
  const step = STEP[direction];
  let current = from;
  for (;;) {
    const next = { row: current.row + step.row, column: current.column + step.column };
    const cell = map[next.row]?.[next.column];
    if (cell === undefined || cell === '#') {
      return current;
    }
    current = next;
    if (cell === 'G') {
      return current;
    }
  }
}

/** Fewest pushes from the start to the hut (breadth-first search), or null if impossible. */
export function minimumMoves(map: readonly string[]): number | null {
  const start = find(map, 'S');
  const goal = find(map, 'G');
  const key = (position: Position) => `${position.row},${position.column}`;
  const seen = new Set([key(start)]);
  let frontier = [start];
  for (let moves = 0; frontier.length > 0; moves += 1) {
    if (frontier.some((position) => key(position) === key(goal))) {
      return moves;
    }
    const next: Position[] = [];
    frontier.forEach((position) => {
      DIRECTIONS.forEach((direction) => {
        const stop = slide(map, position, direction);
        if (!seen.has(key(stop))) {
          seen.add(key(stop));
          next.push(stop);
        }
      });
    });
    frontier = next;
  }
  return null;
}

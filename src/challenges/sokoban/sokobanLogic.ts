/**
 * Sokoban: push every present onto a marked spot. Presents can only be pushed, never pulled.
 * Level legend: # wall, . target, $ present, @ player, * present on target, + player on target.
 */

export interface Position {
  row: number;
  column: number;
}

export interface SokobanLevel {
  walls: ReadonlySet<string>;
  targets: ReadonlySet<string>;
  rows: number;
  columns: number;
}

export interface SokobanState {
  player: Position;
  boxes: ReadonlySet<string>;
}

export type Direction = 'up' | 'down' | 'left' | 'right';

const DELTAS: Record<Direction, Position> = {
  up: { row: -1, column: 0 },
  down: { row: 1, column: 0 },
  left: { row: 0, column: -1 },
  right: { row: 0, column: 1 },
};

export function key(position: Position): string {
  return `${position.row},${position.column}`;
}

export function parseLevel(lines: readonly string[]): { level: SokobanLevel; state: SokobanState } {
  const walls = new Set<string>();
  const targets = new Set<string>();
  const boxes = new Set<string>();
  let player: Position = { row: 0, column: 0 };
  lines.forEach((line, row) => {
    Array.from(line).forEach((char, column) => {
      const position = key({ row, column });
      if (char === '#') walls.add(position);
      if (char === '.' || char === '*' || char === '+') targets.add(position);
      if (char === '$' || char === '*') boxes.add(position);
      if (char === '@' || char === '+') player = { row, column };
    });
  });
  const columns = Math.max(...lines.map((line) => line.length));
  return { level: { walls, targets, rows: lines.length, columns }, state: { player, boxes } };
}

export function move(level: SokobanLevel, state: SokobanState, direction: Direction): SokobanState {
  const delta = DELTAS[direction];
  const next = { row: state.player.row + delta.row, column: state.player.column + delta.column };
  const nextKey = key(next);
  if (level.walls.has(nextKey)) {
    return state;
  }
  if (!state.boxes.has(nextKey)) {
    return { ...state, player: next };
  }
  const beyond = key({ row: next.row + delta.row, column: next.column + delta.column });
  if (level.walls.has(beyond) || state.boxes.has(beyond)) {
    return state;
  }
  const boxes = new Set(state.boxes);
  boxes.delete(nextKey);
  boxes.add(beyond);
  return { player: next, boxes };
}

/** Direction from the player to an adjacent cell, or null when the cell is not adjacent. */
export function directionTo(from: Position, to: Position): Direction | null {
  const rowDelta = to.row - from.row;
  const columnDelta = to.column - from.column;
  if (Math.abs(rowDelta) + Math.abs(columnDelta) !== 1) {
    return null;
  }
  if (rowDelta === -1) return 'up';
  if (rowDelta === 1) return 'down';
  return columnDelta === -1 ? 'left' : 'right';
}

export function isSokobanSolved(level: SokobanLevel, state: SokobanState): boolean {
  return [...state.boxes].every((box) => level.targets.has(box));
}

/**
 * Fewest steps to solve the level (breadth-first search), or null if unsolvable within `maxStates`.
 * Used by tests to prove a level is solvable and that its step limit is fair.
 */
export function shortestSolutionLength(level: SokobanLevel, start: SokobanState, maxStates = 200_000): number | null {
  const serialize = (state: SokobanState) => `${key(state.player)}|${[...state.boxes].sort().join(';')}`;
  const depth = new Map<string, number>([[serialize(start), 0]]);
  const queue: SokobanState[] = [start];
  while (queue.length > 0 && depth.size < maxStates) {
    const current = queue.shift() as SokobanState;
    const currentDepth = depth.get(serialize(current)) ?? 0;
    if (isSokobanSolved(level, current)) {
      return currentDepth;
    }
    for (const direction of Object.keys(DELTAS) as Direction[]) {
      const next = move(level, current, direction);
      const id = serialize(next);
      if (!depth.has(id)) {
        depth.set(id, currentDepth + 1);
        queue.push(next);
      }
    }
  }
  return null;
}

export function isSolvable(level: SokobanLevel, start: SokobanState, maxStates = 200_000): boolean {
  return shortestSolutionLength(level, start, maxStates) !== null;
}

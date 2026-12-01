/**
 * "Lichtstrahl": a beam of light enters the board from the left. Mirrors turn it by 90°.
 * Tapping a mirror flips it between "/" and "\". Bring the light to the star.
 *
 * Board legend: '.' empty, '/' or '\' mirror, '#' present (blocks the light), '*' star.
 */

export type Direction = 'north' | 'east' | 'south' | 'west';
export type Mirror = '/' | '\\';

export interface Position {
  row: number;
  column: number;
}

export interface MirrorBeamLevel {
  board: readonly string[];
  /** Row where the light enters from the left edge, heading east. */
  entryRow: number;
  /** Most mirror flips allowed. */
  maxFlips: number;
}

export interface BeamResult {
  /** Cells the light passes, in order (including mirrors and the star). */
  path: Position[];
  reachedStar: boolean;
  /** The cell the light would enter next when it stops (outside the board or a present). */
  stoppedBefore: Position;
}

const STEP: Record<Direction, Position> = {
  north: { row: -1, column: 0 },
  east: { row: 0, column: 1 },
  south: { row: 1, column: 0 },
  west: { row: 0, column: -1 },
};

const SLASH: Record<Direction, Direction> = { east: 'north', north: 'east', west: 'south', south: 'west' };
const BACKSLASH: Record<Direction, Direction> = { east: 'south', south: 'east', west: 'north', north: 'west' };

export function reflect(direction: Direction, mirror: Mirror): Direction {
  return mirror === '/' ? SLASH[direction] : BACKSLASH[direction];
}

export function flip(mirror: Mirror): Mirror {
  return mirror === '/' ? '\\' : '/';
}

export function isMirror(cell: string | undefined): cell is Mirror {
  return cell === '/' || cell === '\\';
}

export function cellAt(board: readonly string[], position: Position): string | undefined {
  return board[position.row]?.[position.column];
}

/** Follows the light from the left edge until it leaves the board, hits a present or reaches the star. */
export function traceBeam(board: readonly string[], entryRow: number): BeamResult {
  const path: Position[] = [];
  let position: Position = { row: entryRow, column: 0 };
  let direction: Direction = 'east';
  // A beam can visit each cell at most once per direction; more means it runs in circles.
  const limit = board.length * (board[0]?.length ?? 0) * 4;
  for (let steps = 0; steps < limit; steps += 1) {
    const cell = cellAt(board, position);
    if (cell === undefined || cell === '#') {
      return { path, reachedStar: false, stoppedBefore: position };
    }
    path.push(position);
    if (cell === '*') {
      return { path, reachedStar: true, stoppedBefore: position };
    }
    if (isMirror(cell)) {
      direction = reflect(direction, cell);
    }
    const step = STEP[direction];
    position = { row: position.row + step.row, column: position.column + step.column };
  }
  return { path, reachedStar: false, stoppedBefore: position };
}

/** The board with the mirror at `position` flipped. */
export function flipMirrorAt(board: readonly string[], position: Position): string[] {
  return board.map((line, row) => {
    if (row !== position.row) {
      return line;
    }
    const cell = line[position.column];
    if (!isMirror(cell)) {
      return line;
    }
    return line.slice(0, position.column) + flip(cell) + line.slice(position.column + 1);
  });
}

/** Fewest flips that bring the light to the star (null: impossible). Tries every mirror setting. */
export function minimumFlips(board: readonly string[], entryRow: number): number | null {
  const mirrors: Position[] = [];
  board.forEach((line, row) =>
    [...line].forEach((cell, column) => {
      if (isMirror(cell)) {
        mirrors.push({ row, column });
      }
    }),
  );
  let best: number | null = null;
  for (let mask = 0; mask < 2 ** mirrors.length; mask += 1) {
    let flipped = [...board];
    let flips = 0;
    mirrors.forEach((position, index) => {
      if ((mask >> index) & 1) {
        flipped = flipMirrorAt(flipped, position);
        flips += 1;
      }
    });
    if ((best === null || flips < best) && traceBeam(flipped, entryRow).reachedStar) {
      best = flips;
    }
  }
  return best;
}

import { randomInt, type RandomSource } from '../../core/random.ts';

/**
 * Match-3 ("Plätzchen-Reihe"): swap two neighbouring pieces so that three or more of a kind
 * stand in a row or column. They disappear, the pieces above fall down, new ones fall in from the top.
 *
 * The board is a flat array, row by row. Every piece carries an id, so the view can animate it
 * while it falls to its new place.
 */

export interface Piece {
  id: number;
  kind: number;
}

export interface Board {
  size: number;
  kinds: number;
  cells: Piece[];
}

/** A new piece that fell into the board, and how many rows above the board it started. */
export interface Drop {
  id: number;
  fromRowsAbove: number;
}

export interface CascadeStep {
  /** Indexes that matched in this step. */
  matched: number[];
  /** Board after removing the matches and letting everything fall. */
  board: Board;
  drops: Drop[];
}

let nextId = 1;
function newPiece(kinds: number, random: RandomSource): Piece {
  nextId += 1;
  return { id: nextId, kind: randomInt(random, 0, kinds - 1) };
}

const rowOf = (board: Board, index: number) => Math.floor(index / board.size);
const columnOf = (board: Board, index: number) => index % board.size;

export function areNeighbours(board: Board, a: number, b: number): boolean {
  const rowDistance = Math.abs(rowOf(board, a) - rowOf(board, b));
  const columnDistance = Math.abs(columnOf(board, a) - columnOf(board, b));
  return rowDistance + columnDistance === 1;
}

/** All indexes that are part of a line of three or more equal pieces. */
export function findMatches(board: Board): number[] {
  const { size, cells } = board;
  const matched = new Set<number>();
  const scan = (indexAt: (line: number, position: number) => number) => {
    for (let line = 0; line < size; line += 1) {
      let runStart = 0;
      for (let position = 1; position <= size; position += 1) {
        const same =
          position < size && cells[indexAt(line, position)]?.kind === cells[indexAt(line, runStart)]?.kind;
        if (!same) {
          if (position - runStart >= 3) {
            for (let inRun = runStart; inRun < position; inRun += 1) {
              matched.add(indexAt(line, inRun));
            }
          }
          runStart = position;
        }
      }
    }
  };
  scan((row, column) => row * size + column);
  scan((column, row) => row * size + column);
  return [...matched].sort((a, b) => a - b);
}

export function swap(board: Board, a: number, b: number): Board {
  const cells = [...board.cells];
  const first = cells[a];
  const second = cells[b];
  if (!first || !second) {
    return board;
  }
  cells[a] = second;
  cells[b] = first;
  return { ...board, cells };
}

/** A swap only counts if it makes a line. */
export function isValidSwap(board: Board, a: number, b: number): boolean {
  return areNeighbours(board, a, b) && findMatches(swap(board, a, b)).length > 0;
}

export function hasValidMove(board: Board): boolean {
  for (let index = 0; index < board.cells.length; index += 1) {
    const right = columnOf(board, index) < board.size - 1 ? index + 1 : -1;
    const below = index + board.size < board.cells.length ? index + board.size : -1;
    if ((right >= 0 && isValidSwap(board, index, right)) || (below >= 0 && isValidSwap(board, index, below))) {
      return true;
    }
  }
  return false;
}

/** Removes the matched pieces, lets the rest fall and fills the gaps from the top. */
export function collapse(board: Board, matched: readonly number[], random: RandomSource): { board: Board; drops: Drop[] } {
  const { size, kinds } = board;
  const removed = new Set(matched);
  const cells: Piece[] = [...board.cells];
  const drops: Drop[] = [];
  for (let column = 0; column < size; column += 1) {
    const survivors: Piece[] = [];
    for (let row = size - 1; row >= 0; row -= 1) {
      const index = row * size + column;
      const piece = board.cells[index];
      if (piece && !removed.has(index)) {
        survivors.push(piece);
      }
    }
    const missing = size - survivors.length;
    for (let row = size - 1; row >= 0; row -= 1) {
      const fromBottom = size - 1 - row;
      const survivor = survivors[fromBottom];
      if (survivor) {
        cells[row * size + column] = survivor;
      } else {
        const piece = newPiece(kinds, random);
        cells[row * size + column] = piece;
        drops.push({ id: piece.id, fromRowsAbove: missing });
      }
    }
  }
  return { board: { ...board, cells }, drops };
}

/** Plays out all chain reactions after a swap, step by step (for the animation). */
export function resolveCascade(board: Board, random: RandomSource): CascadeStep[] {
  const steps: CascadeStep[] = [];
  let current = board;
  for (let guard = 0; guard < 50; guard += 1) {
    const matched = findMatches(current);
    if (matched.length === 0) {
      break;
    }
    const result = collapse(current, matched, random);
    steps.push({ matched, board: result.board, drops: result.drops });
    current = result.board;
  }
  return steps;
}

/** A start board without ready-made lines and with at least one possible move. */
export function createBoard(size: number, kinds: number, random: RandomSource): Board {
  for (;;) {
    const cells: Piece[] = [];
    for (let index = 0; index < size * size; index += 1) {
      let piece = newPiece(kinds, random);
      const row = Math.floor(index / size);
      const column = index % size;
      // Re-roll a piece that would complete a line of three right away.
      for (let attempt = 0; attempt < 10; attempt += 1) {
        const leftTwo = column >= 2 && cells[index - 1]?.kind === piece.kind && cells[index - 2]?.kind === piece.kind;
        const upTwo = row >= 2 && cells[index - size]?.kind === piece.kind && cells[index - 2 * size]?.kind === piece.kind;
        if (!leftTwo && !upTwo) {
          break;
        }
        piece = newPiece(kinds, random);
      }
      cells.push(piece);
    }
    const board = { size, kinds, cells };
    if (findMatches(board).length === 0 && hasValidMove(board)) {
      return board;
    }
  }
}

/** Counts the pieces of `kind` among the matched indexes of all cascade steps. */
export function collected(steps: readonly CascadeStep[], before: Board, kind: number): number {
  let count = 0;
  let board = before;
  steps.forEach((step) => {
    count += step.matched.filter((index) => board.cells[index]?.kind === kind).length;
    board = step.board;
  });
  return count;
}

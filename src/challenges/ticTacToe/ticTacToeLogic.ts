export type Mark = 'player' | 'elf' | null;
export type Board = Mark[];
export type Outcome = 'player' | 'elf' | 'draw' | null;

const LINES: readonly (readonly [number, number, number])[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function emptyBoard(): Board {
  return Array<Mark>(9).fill(null);
}

export function outcomeOf(board: Board): Outcome {
  for (const [a, b, c] of LINES) {
    const mark = board[a];
    if (mark && mark === board[b] && mark === board[c]) {
      return mark;
    }
  }
  return board.every((cell) => cell !== null) ? 'draw' : null;
}

export function place(board: Board, index: number, mark: Exclude<Mark, null>): Board {
  if (board[index] !== null || outcomeOf(board) !== null) {
    return board;
  }
  const next = [...board];
  next[index] = mark;
  return next;
}

function minimax(board: Board, elfToMove: boolean, depth: number): number {
  const outcome = outcomeOf(board);
  if (outcome === 'elf') return 10 - depth;
  if (outcome === 'player') return depth - 10;
  if (outcome === 'draw') return 0;

  const scores = board
    .map((cell, index) => (cell === null ? index : -1))
    .filter((index) => index >= 0)
    .map((index) => minimax(place(board, index, elfToMove ? 'elf' : 'player'), !elfToMove, depth + 1));
  return elfToMove ? Math.max(...scores) : Math.min(...scores);
}

/** The elf plays perfectly. The player can therefore reach at most a draw, which counts as success. */
export function bestElfMove(board: Board): number {
  let bestScore = Number.NEGATIVE_INFINITY;
  let bestIndex = -1;
  board.forEach((cell, index) => {
    if (cell !== null) {
      return;
    }
    const score = minimax(place(board, index, 'elf'), false, 1);
    if (score > bestScore) {
      bestScore = score;
      bestIndex = index;
    }
  });
  return bestIndex;
}

/** Cell states of an interactive nonogram: 0 empty, 1 filled, 2 marked as empty (X). */
export type NonogramCellState = 0 | 1 | 2;

export function nextCellState(state: NonogramCellState): NonogramCellState {
  return ((state + 1) % 3) as NonogramCellState;
}

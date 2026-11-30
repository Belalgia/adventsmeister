/** Towers of Hanoi. Discs are numbers (1 = smallest); each tower lists discs from bottom to top. */
export type Towers = number[][];

export function createTowers(discCount: number): Towers {
  return [Array.from({ length: discCount }, (_, index) => discCount - index), [], []];
}

export function topDisc(tower: readonly number[]): number | undefined {
  return tower[tower.length - 1];
}

export function canMoveDisc(towers: Towers, from: number, to: number): boolean {
  if (from === to) {
    return false;
  }
  const moving = topDisc(towers[from] ?? []);
  if (moving === undefined) {
    return false;
  }
  const target = topDisc(towers[to] ?? []);
  return target === undefined || target > moving;
}

export function moveDisc(towers: Towers, from: number, to: number): Towers {
  if (!canMoveDisc(towers, from, to)) {
    return towers;
  }
  const next = towers.map((tower) => [...tower]);
  const disc = next[from]?.pop();
  if (disc !== undefined) {
    next[to]?.push(disc);
  }
  return next;
}

export function isHanoiSolved(towers: Towers, discCount: number): boolean {
  return (towers[2]?.length ?? 0) === discCount;
}

export function minimumMoves(discCount: number): number {
  return 2 ** discCount - 1;
}

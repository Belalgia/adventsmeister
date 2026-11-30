/** 0 is the empty slot. Solved: 1 … n-1, then 0. */
export type Tiles = number[];

export function solvedTiles(size: number): Tiles {
  return [...Array.from({ length: size * size - 1 }, (_, index) => index + 1), 0];
}

export function neighbours(index: number, size: number): number[] {
  const row = Math.floor(index / size);
  const column = index % size;
  const result: number[] = [];
  if (row > 0) result.push(index - size);
  if (row < size - 1) result.push(index + size);
  if (column > 0) result.push(index - 1);
  if (column < size - 1) result.push(index + 1);
  return result;
}

export function canMove(tiles: Tiles, size: number, index: number): boolean {
  return neighbours(index, size).some((neighbour) => tiles[neighbour] === 0);
}

export function moveTile(tiles: Tiles, size: number, index: number): Tiles {
  if (!canMove(tiles, size, index)) {
    return tiles;
  }
  const empty = tiles.indexOf(0);
  const next = [...tiles];
  next[empty] = tiles[index] ?? 0;
  next[index] = 0;
  return next;
}

export function isSolvedTiles(tiles: Tiles): boolean {
  return tiles.every((tile, index) => (index === tiles.length - 1 ? tile === 0 : tile === index + 1));
}

/**
 * Fewest moves from `start` to the solved order (breadth-first search).
 * Fine for the 3×3 puzzle (at most 181,440 positions); used to prove the level's move limit.
 */
export function optimalMoveCount(start: Tiles, size: number): number {
  const goal = solvedTiles(size).join(',');
  const startKey = start.join(',');
  if (startKey === goal) {
    return 0;
  }
  const distance = new Map<string, number>([[startKey, 0]]);
  let frontier: Tiles[] = [start];
  while (frontier.length > 0) {
    const next: Tiles[] = [];
    for (const tiles of frontier) {
      const steps = (distance.get(tiles.join(',')) ?? 0) + 1;
      for (const index of neighbours(tiles.indexOf(0), size)) {
        const moved = moveTile(tiles, size, index);
        const key = moved.join(',');
        if (key === goal) {
          return steps;
        }
        if (!distance.has(key)) {
          distance.set(key, steps);
          next.push(moved);
        }
      }
    }
    frontier = next;
  }
  return Number.POSITIVE_INFINITY;
}

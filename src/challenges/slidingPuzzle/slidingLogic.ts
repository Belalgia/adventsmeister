import type { RandomSource } from '../../core/random.ts';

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

/** Shuffles by legal moves only, so the result is always solvable. */
export function shuffledTiles(size: number, moves: number, random: RandomSource): Tiles {
  let tiles = solvedTiles(size);
  let previousEmpty = -1;
  for (let step = 0; step < moves; step += 1) {
    const empty = tiles.indexOf(0);
    const options = neighbours(empty, size).filter((index) => index !== previousEmpty);
    const choice = options[Math.floor(random() * options.length)] ?? options[0] ?? empty;
    previousEmpty = empty;
    tiles = moveTile(tiles, size, choice);
  }
  if (isSolvedTiles(tiles)) {
    tiles = moveTile(tiles, size, tiles.length - 2);
  }
  return tiles;
}

export function isSolvedTiles(tiles: Tiles): boolean {
  return tiles.every((tile, index) => (index === tiles.length - 1 ? tile === 0 : tile === index + 1));
}

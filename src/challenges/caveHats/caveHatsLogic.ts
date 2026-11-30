import { shuffle, type RandomSource } from '../../core/random.ts';

/**
 * The cave puzzle: elves leave a dark cave one by one. Nobody knows the colour of their own cap,
 * but everyone sees the caps of those already standing in line. The line must end up grouped by colour.
 *
 * The only safe strategy is to insert each newcomer exactly at the border between the colours
 * (or at an end while there is only one colour). This is insertion into a sorted list.
 */

export type Hat = 'black' | 'white';

/**
 * Creates `count` caps with between `minPerColor` and `count - minPerColor` of each colour,
 * in random order. A fixed healthy mix makes every round equally hard: with 19 black and
 * 1 white cap the trick would never show.
 */
export function createHats(count: number, minPerColor: number, random: RandomSource): Hat[] {
  if (minPerColor * 2 > count) {
    throw new Error('minPerColor is too large for the number of caps.');
  }
  const spread = count - 2 * minPerColor;
  const blackCount = minPerColor + Math.floor(random() * (spread + 1));
  const hats: Hat[] = [
    ...Array<Hat>(blackCount).fill('black'),
    ...Array<Hat>(count - blackCount).fill('white'),
  ];
  return shuffle(hats, random);
}

/** Gap positions (0 … line.length) where inserting an unknown hat keeps the line grouped. */
export function safeGaps(line: readonly Hat[]): number[] {
  const borders: number[] = [];
  for (let index = 1; index < line.length; index += 1) {
    if (line[index] !== line[index - 1]) {
      borders.push(index);
    }
  }
  if (borders.length === 1) {
    return borders;
  }
  if (borders.length === 0) {
    return line.length === 0 ? [0] : [0, line.length];
  }
  // More than one border means the line is already broken; no gap is safe.
  return [];
}

export function isSafeGap(line: readonly Hat[], gap: number): boolean {
  return safeGaps(line).includes(gap);
}

export function insertAt(line: readonly Hat[], gap: number, hat: Hat): Hat[] {
  return [...line.slice(0, gap), hat, ...line.slice(gap)];
}

export function isGrouped(line: readonly Hat[]): boolean {
  let changes = 0;
  for (let index = 1; index < line.length; index += 1) {
    if (line[index] !== line[index - 1]) {
      changes += 1;
    }
  }
  return changes <= 1;
}

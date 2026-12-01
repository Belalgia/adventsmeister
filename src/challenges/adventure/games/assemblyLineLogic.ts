import { randomInt, type RandomSource } from '../../../core/random.ts';

/**
 * Act 3, "Das Wichtel-Fließband": toys roll along the belt one after another.
 * Each toy belongs into one of three boxes, as the building plan says. The belt gets faster.
 */

export interface Toy {
  icon: string;
  name: string;
  /** Index of the box it belongs into. */
  box: number;
}

export interface AssemblyLineLevel {
  toys: readonly Toy[];
  boxes: readonly string[];
  count: number;
  /** Travel time over the belt for the first and for the last toy. */
  slowestMs: number;
  fastestMs: number;
  maxMistakes: number;
}

/** The toys in the order they come, never the same toy twice in a row. */
export function planToys(level: AssemblyLineLevel, random: RandomSource): number[] {
  const order: number[] = [];
  while (order.length < level.count) {
    const toy = randomInt(random, 0, level.toys.length - 1);
    if (toy !== order[order.length - 1]) {
      order.push(toy);
    }
  }
  return order;
}

/** Travel time of the toy with this position in the line: the belt speeds up evenly. */
export function travelMs(level: AssemblyLineLevel, position: number): number {
  const progress = level.count <= 1 ? 0 : position / (level.count - 1);
  return Math.round(level.slowestMs - (level.slowestMs - level.fastestMs) * progress);
}

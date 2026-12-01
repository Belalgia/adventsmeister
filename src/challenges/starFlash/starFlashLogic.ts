import type { RandomSource } from '../../core/random.ts';

export interface StarPosition {
  x: number;
  y: number;
}

/**
 * Places `count` stars in a unit square (0…1) with a minimum distance,
 * so no two stars overlap and every star is countable.
 */
export function placeStars(count: number, random: RandomSource, minDistance = 0.16): StarPosition[] {
  const stars: StarPosition[] = [];
  let attempts = 0;
  while (stars.length < count && attempts < 5000) {
    attempts += 1;
    const candidate = { x: 0.08 + random() * 0.84, y: 0.08 + random() * 0.84 };
    const fits = stars.every((star) => Math.hypot(star.x - candidate.x, star.y - candidate.y) >= minDistance);
    if (fits) {
      stars.push(candidate);
    }
  }
  return stars;
}

/** Star counts for all rounds: the first from `first`, the others from `later`, rising from round to round. */
export function planStarCounts(
  rounds: number,
  first: { min: number; max: number },
  later: { min: number; max: number },
  random: RandomSource,
): number[] {
  const pick = (range: { min: number; max: number }) => range.min + Math.floor(random() * (range.max - range.min + 1));
  const rest = Array.from({ length: rounds - 1 }, () => pick(later)).sort((a, b) => a - b);
  return [pick(first), ...rest];
}

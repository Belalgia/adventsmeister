import { createRandom } from '../../../core/random.ts';

export interface PlacedCookie {
  x: number;
  y: number;
  rotation: number;
  isHeart: boolean;
}

const PLATE_RADIUS = 41;
const MIN_DISTANCE = 10.5;

/**
 * Where the cookies lie on the plate. A fixed seed makes the picture the same on every device,
 * so the number of hearts always matches the riddle (checked by content.test.ts).
 * Cookies never overlap and stay inside the plate, so every heart is countable.
 */
export function layoutCookiePlate(hearts: number, others: number, seed: number): PlacedCookie[] {
  const random = createRandom(seed);
  const positions: { x: number; y: number }[] = [];
  for (let attempt = 0; attempt < 20_000 && positions.length < hearts + others; attempt += 1) {
    const candidate = { x: 9 + random() * 82, y: 9 + random() * 82 };
    const onPlate = Math.hypot(candidate.x - 50, candidate.y - 50) <= PLATE_RADIUS;
    const free = positions.every((other) => Math.hypot(other.x - candidate.x, other.y - candidate.y) >= MIN_DISTANCE);
    if (onPlate && free) {
      positions.push(candidate);
    }
  }
  return positions.map((position, index) => ({
    ...position,
    rotation: Math.round(random() * 60 - 30),
    isHeart: index < hearts,
  }));
}

/** Width of a matchstick equation: 16 units per character. */
export function matchstickViewBox(equation: string): string {
  return `0 0 ${equation.length * 16 + 2} 28`;
}

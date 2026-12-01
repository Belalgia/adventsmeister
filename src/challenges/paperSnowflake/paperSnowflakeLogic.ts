import { shuffle, type RandomSource } from '../../core/random.ts';

/**
 * "Schneeflocke ausschneiden": a square sheet is folded twice (in half, then in half again).
 * Shapes are cut into the folded quarter. Which pattern appears when you unfold it?
 *
 * A quarter is a small grid of strings, '#' = cut out. The folds are its right and bottom edges,
 * so the corner at the bottom right is the centre of the unfolded sheet.
 */

export type Pattern = readonly string[];

export function mirrorHorizontally(pattern: Pattern): string[] {
  return pattern.map((row) => [...row].reverse().join(''));
}

export function mirrorVertically(pattern: Pattern): string[] {
  return [...pattern].reverse();
}

function joinSideBySide(left: Pattern, right: Pattern): string[] {
  return left.map((row, index) => row + (right[index] ?? ''));
}

/** The real unfolding: every fold mirrors the cuts across the fold line. */
export function unfold(quarter: Pattern): string[] {
  const top = joinSideBySide(quarter, mirrorHorizontally(quarter));
  return [...top, ...mirrorVertically(top)];
}

/** Wrong idea 1: the quarter repeated four times, as if the paper had been cut in pieces, not folded. */
export function tiled(quarter: Pattern): string[] {
  const top = joinSideBySide(quarter, quarter);
  return [...top, ...top];
}

/** Wrong idea 2: mirrored left to right only, the top half repeated below. */
export function mirroredOnce(quarter: Pattern): string[] {
  const top = joinSideBySide(quarter, mirrorHorizontally(quarter));
  return [...top, ...top];
}

/** Wrong idea 3: folds on the wrong sides (centre at the top left), so the quarter ends up turned. */
export function wrongCorner(quarter: Pattern): string[] {
  return unfold(mirrorVertically(mirrorHorizontally(quarter)));
}

export interface SnowflakeRound {
  quarter: Pattern;
  /** Four unfolded patterns; exactly one is right. */
  options: string[][];
  correct: number;
}

const samePattern = (a: Pattern, b: Pattern) => a.join('/') === b.join('/');

/** The right answer plus the three typical mistakes, in random order. All four must look different. */
export function createRound(quarter: Pattern, random: RandomSource): SnowflakeRound {
  const right = unfold(quarter);
  const candidates = [right, tiled(quarter), mirroredOnce(quarter), wrongCorner(quarter)];
  candidates.forEach((candidate, index) => {
    candidates.slice(index + 1).forEach((other) => {
      if (samePattern(candidate, other)) {
        throw new Error('A quarter must be asymmetric enough that all four answers differ.');
      }
    });
  });
  const options = shuffle(candidates, random);
  return { quarter, options, correct: options.findIndex((option) => samePattern(option, right)) };
}

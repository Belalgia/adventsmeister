import { shuffle, type RandomSource } from '../../core/random.ts';

export interface PegFeedback {
  /** Right colour in the right place. */
  exact: number;
  /** Right colour in the wrong place. */
  colorOnly: number;
}

/** Secret of distinct colours, chosen from `colorCount` colours. */
export function createSecret(colorCount: number, length: number, random: RandomSource): number[] {
  return shuffle(
    Array.from({ length: colorCount }, (_, index) => index),
    random,
  ).slice(0, length);
}

export function scoreGuess(secret: readonly number[], guess: readonly number[]): PegFeedback {
  let exact = 0;
  const secretRest = new Map<number, number>();
  const guessRest = new Map<number, number>();
  secret.forEach((color, index) => {
    if (guess[index] === color) {
      exact += 1;
    } else {
      secretRest.set(color, (secretRest.get(color) ?? 0) + 1);
      const guessed = guess[index];
      if (guessed !== undefined) {
        guessRest.set(guessed, (guessRest.get(guessed) ?? 0) + 1);
      }
    }
  });
  let colorOnly = 0;
  guessRest.forEach((count, color) => {
    colorOnly += Math.min(count, secretRest.get(color) ?? 0);
  });
  return { exact, colorOnly };
}

export function isSolved(feedback: PegFeedback, length: number): boolean {
  return feedback.exact === length;
}

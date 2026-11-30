export type GuessFeedback = 'higher' | 'lower' | 'correct';

export interface HigherLowerState {
  secret: number;
  min: number;
  max: number;
  maxGuesses: number;
  guesses: number[];
}

export function createHigherLower(secret: number, min: number, max: number, maxGuesses: number): HigherLowerState {
  return { secret, min, max, maxGuesses, guesses: [] };
}

export function feedbackFor(state: HigherLowerState, guess: number): GuessFeedback {
  if (guess === state.secret) {
    return 'correct';
  }
  return guess < state.secret ? 'higher' : 'lower';
}

export function isValidGuess(state: HigherLowerState, guess: number): boolean {
  return Number.isInteger(guess) && guess >= state.min && guess <= state.max;
}

export function guessesLeft(state: HigherLowerState): number {
  return state.maxGuesses - state.guesses.length;
}

/** The range that is still possible after all feedback so far. */
export function remainingRange(state: HigherLowerState): { low: number; high: number } {
  return state.guesses.reduce(
    (range, guess) => {
      const feedback = feedbackFor(state, guess);
      if (feedback === 'higher') {
        return { ...range, low: Math.max(range.low, guess + 1) };
      }
      if (feedback === 'lower') {
        return { ...range, high: Math.min(range.high, guess - 1) };
      }
      return { low: guess, high: guess };
    },
    { low: state.min, high: state.max },
  );
}

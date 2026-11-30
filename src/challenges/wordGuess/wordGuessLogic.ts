export type LetterResult = 'correct' | 'present' | 'absent';

/** Wordle-style scoring with correct handling of repeated letters. */
export function scoreWord(target: string, guess: string): LetterResult[] {
  const targetLetters = target.toUpperCase().split('');
  const guessLetters = guess.toUpperCase().split('');
  const result: LetterResult[] = guessLetters.map(() => 'absent');
  const remaining = new Map<string, number>();

  guessLetters.forEach((letter, index) => {
    if (letter === targetLetters[index]) {
      result[index] = 'correct';
    } else {
      const targetLetter = targetLetters[index];
      if (targetLetter !== undefined) {
        remaining.set(targetLetter, (remaining.get(targetLetter) ?? 0) + 1);
      }
    }
  });

  guessLetters.forEach((letter, index) => {
    if (result[index] === 'correct') {
      return;
    }
    const count = remaining.get(letter) ?? 0;
    if (count > 0) {
      result[index] = 'present';
      remaining.set(letter, count - 1);
    }
  });

  return result;
}

export function isWordValid(guess: string, length: number): boolean {
  return new RegExp(`^[A-Z]{${length}}$`).test(guess.toUpperCase());
}

/** Best known result per letter, for colouring the on-screen keyboard. */
export function keyboardHints(target: string, guesses: readonly string[]): Map<string, LetterResult> {
  const rank: Record<LetterResult, number> = { absent: 0, present: 1, correct: 2 };
  const hints = new Map<string, LetterResult>();
  guesses.forEach((guess) => {
    scoreWord(target, guess).forEach((result, index) => {
      const letter = guess.toUpperCase()[index];
      if (letter === undefined) {
        return;
      }
      const known = hints.get(letter);
      if (known === undefined || rank[result] > rank[known]) {
        hints.set(letter, result);
      }
    });
  });
  return hints;
}

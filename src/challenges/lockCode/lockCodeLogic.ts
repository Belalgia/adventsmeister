/**
 * The final padlock riddle: find a three-digit code from hints of the form
 * "n digits are correct and in the right place, m digits are correct but in the wrong place".
 */

export interface LockHint {
  code: string;
  rightPlace: number;
  wrongPlace: number;
}

export function compareCodes(secret: string, guess: string): { rightPlace: number; wrongPlace: number } {
  let rightPlace = 0;
  const secretRest: string[] = [];
  const guessRest: string[] = [];
  Array.from(guess).forEach((digit, index) => {
    if (secret[index] === digit) {
      rightPlace += 1;
    } else {
      secretRest.push(secret[index] ?? '');
      guessRest.push(digit);
    }
  });
  let wrongPlace = 0;
  guessRest.forEach((digit) => {
    const position = secretRest.indexOf(digit);
    if (position >= 0) {
      wrongPlace += 1;
      secretRest.splice(position, 1);
    }
  });
  return { rightPlace, wrongPlace };
}

export function satisfiesHints(candidate: string, hints: readonly LockHint[]): boolean {
  return hints.every((hint) => {
    const result = compareCodes(candidate, hint.code);
    return result.rightPlace === hint.rightPlace && result.wrongPlace === hint.wrongPlace;
  });
}

/** All codes of the given length that satisfy every hint. Tests require exactly one. */
export function matchingCodes(hints: readonly LockHint[], length: number): string[] {
  const total = 10 ** length;
  const result: string[] = [];
  for (let value = 0; value < total; value += 1) {
    const candidate = String(value).padStart(length, '0');
    if (satisfiesHints(candidate, hints)) {
      result.push(candidate);
    }
  }
  return result;
}

export function describeHint(hint: LockHint): string {
  const parts: string[] = [];
  if (hint.rightPlace === 0 && hint.wrongPlace === 0) {
    return 'Keine Ziffer ist richtig.';
  }
  if (hint.rightPlace > 0) {
    parts.push(`${hint.rightPlace === 1 ? 'Eine Ziffer ist' : `${hint.rightPlace} Ziffern sind`} richtig und richtig platziert`);
  }
  if (hint.wrongPlace > 0) {
    parts.push(`${hint.wrongPlace === 1 ? 'eine Ziffer ist' : `${hint.wrongPlace} Ziffern sind`} richtig, aber falsch platziert`);
  }
  const sentence = parts.join(', ');
  return `${sentence.charAt(0).toUpperCase()}${sentence.slice(1)}.`;
}

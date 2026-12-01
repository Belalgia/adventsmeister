/** Pure helpers of the door 24 adventure. */

/** Inserts the player's name for every `{name}` and the act's letter for `{letter}`. */
export function personalize(text: string, name: string, letter = ''): string {
  return text.replaceAll('{name}', name).replaceAll('{letter}', letter);
}

/**
 * The golden letters of the adventure. They come from the padlock code: every digit is the
 * position of a letter in the alphabet (1 = A, 2 = B, …). The code itself is never shown.
 */
export function lettersOfCode(code: string): string[] {
  return [...code].map((digit) => {
    const position = Number(digit);
    return position >= 1 && position <= 26 ? String.fromCharCode(64 + position) : '?';
  });
}

/** The word made of all letters, e.g. for the last reward. */
export function codeWord(code: string): string {
  return lettersOfCode(code).join('');
}

/** Letters shown on the map: found for finished acts, '?' for the others. */
export function revealedLetters(code: string, finishedActs: number): string[] {
  return lettersOfCode(code).map((letter, index) => (index < finishedActs ? letter : '?'));
}

export type ActStatus = 'done' | 'current' | 'locked';

export function actStatus(index: number, finishedActs: number): ActStatus {
  if (index < finishedActs) {
    return 'done';
  }
  return index === finishedActs ? 'current' : 'locked';
}

/** Where a saved checkpoint (number of solved games) puts the player: which act, which game. */
export function positionOfCheckpoint(gamesPerAct: readonly number[], solvedGames: number): { act: number; gameInAct: number } {
  let remaining = Math.max(0, solvedGames);
  for (let act = 0; act < gamesPerAct.length; act += 1) {
    const games = gamesPerAct[act] ?? 0;
    if (remaining < games) {
      return { act, gameInAct: remaining };
    }
    remaining -= games;
  }
  return { act: gamesPerAct.length, gameInAct: 0 };
}

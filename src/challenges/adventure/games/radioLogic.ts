/**
 * Act 4, "Der Funkspruch": a message encrypted with a keyword (Vigenère).
 * Every letter is shifted forward by the value of the keyword letter above it (A = 0, B = 1, …).
 * To read it, shift back. Spaces stay and do not use up keyword letters.
 */

const A = 'A'.charCodeAt(0);

function shiftLetter(letter: string, by: number): string {
  return String.fromCharCode(((letter.charCodeAt(0) - A + by + 26 * 10) % 26) + A);
}

/** The keyword letter that belongs to every character (spaces get none). */
export function keyLetters(text: string, keyword: string): (string | null)[] {
  let used = 0;
  return [...text].map((character) => {
    if (character === ' ') {
      return null;
    }
    const letter = keyword[used % keyword.length] ?? 'A';
    used += 1;
    return letter;
  });
}

function transform(text: string, keyword: string, direction: 1 | -1): string {
  const keys = keyLetters(text, keyword);
  return [...text]
    .map((character, index) => {
      const key = keys[index];
      return key === null || key === undefined ? character : shiftLetter(character, direction * (key.charCodeAt(0) - A));
    })
    .join('');
}

export const encrypt = (plaintext: string, keyword: string) => transform(plaintext, keyword, 1);
export const decrypt = (ciphertext: string, keyword: string) => transform(ciphertext, keyword, -1);

/** Compares answers by their letters only: case, spaces and punctuation do not matter. */
export function sameMessage(a: string, b: string): boolean {
  const letters = (text: string) => text.toUpperCase().replace(/[^A-Z]/g, '');
  return letters(a) === letters(b);
}

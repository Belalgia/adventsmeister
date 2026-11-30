const ALPHABET_SIZE = 26;
const CODE_A = 'A'.charCodeAt(0);

/** Shifts every letter A–Z by `shift` positions (wrapping around). Other characters stay as they are. */
export function caesarShift(text: string, shift: number): string {
  const normalizedShift = ((shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE;
  return text
    .toUpperCase()
    .split('')
    .map((char) => {
      const code = char.charCodeAt(0) - CODE_A;
      if (code < 0 || code >= ALPHABET_SIZE) {
        return char;
      }
      return String.fromCharCode(CODE_A + ((code + normalizedShift) % ALPHABET_SIZE));
    })
    .join('');
}

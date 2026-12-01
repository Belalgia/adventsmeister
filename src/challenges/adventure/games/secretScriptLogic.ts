/**
 * Act 2, "Griesgrams Geheimschrift": every letter is replaced by a symbol (substitution cipher).
 * One sign shows a word the player knows (the way back to the ice castle). From it she learns some
 * symbols, and the rest she works out from the words of the real message.
 */

export interface SecretScriptLevel {
  /** Symbol for every letter A–Z, in alphabetical order. */
  symbols: readonly string[];
  /** The sign pointing back, whose meaning the story tells. */
  knownWord: string;
  /** The message that has to be decoded. */
  message: string;
  maxChecks: number;
}

const A = 'A'.charCodeAt(0);

export function symbolOf(level: SecretScriptLevel, letter: string): string {
  return level.symbols[letter.charCodeAt(0) - A] ?? letter;
}

/** Text in secret script; spaces stay spaces. */
export function encode(level: SecretScriptLevel, text: string): string[] {
  return [...text].map((character) => (character === ' ' ? ' ' : symbolOf(level, character)));
}

/** Every symbol that occurs on the signs, each once, in order of appearance. */
export function symbolsOnSigns(level: SecretScriptLevel): string[] {
  const seen: string[] = [];
  [...encode(level, level.knownWord), ...encode(level, level.message)].forEach((symbol) => {
    if (symbol !== ' ' && !seen.includes(symbol)) {
      seen.push(symbol);
    }
  });
  return seen;
}

/** The message as the player has decoded it so far ('·' where a symbol has no letter yet). */
export function decodeWith(level: SecretScriptLevel, guesses: ReadonlyMap<string, string>): string {
  return encode(level, level.message)
    .map((symbol) => (symbol === ' ' ? ' ' : (guesses.get(symbol) ?? '·')))
    .join('');
}

export function isDecoded(level: SecretScriptLevel, guesses: ReadonlyMap<string, string>): boolean {
  return decodeWith(level, guesses) === level.message;
}

/**
 * Makes free-text answers comparable:
 * case-insensitive, umlauts folded (ä -> ae), surrounding whitespace and punctuation ignored,
 * inner whitespace collapsed and decimal comma treated like a dot.
 */
export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replaceAll('ä', 'ae')
    .replaceAll('ö', 'oe')
    .replaceAll('ü', 'ue')
    .replaceAll('ß', 'ss')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/^[\s.,!?;:"'„“]+|[\s.,!?;:"'„“]+$/g, '')
    .replace(/\s+/g, ' ');
}

export function matchesAnyAnswer(input: string, acceptedAnswers: readonly string[]): boolean {
  const normalized = normalizeAnswer(input);
  if (normalized.length === 0) {
    return false;
  }
  return acceptedAnswers.some((answer) => normalizeAnswer(answer) === normalized);
}

/** German genitive for the headline: "Anna" → "Annas", "Klaus" → "Klaus’". */
export function possessive(name: string): string {
  return /[sxzß]$/i.test(name) ? `${name}’` : `${name}s`;
}

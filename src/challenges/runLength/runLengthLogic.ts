/**
 * "Kodieren": a picture row is written as the lengths of its runs, always starting with white.
 * ".##...#." → 1 2 3 1 1. A row that starts black begins with 0: "##.." → 0 2 2.
 * This is run-length encoding, the idea behind fax machines and many image formats.
 */
export function encodeRow(row: string): number[] {
  const runs: number[] = [];
  let current = '.';
  let length = 0;
  for (const pixel of row) {
    if (pixel === current) {
      length += 1;
    } else {
      runs.push(length);
      current = pixel;
      length = 1;
    }
  }
  runs.push(length);
  return runs;
}

export function sameCode(a: readonly number[], b: readonly number[]): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

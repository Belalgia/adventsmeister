/**
 * Sort numbered baubles by swapping neighbours only.
 * The minimum number of neighbour swaps equals the number of inversions (pairs in the wrong order),
 * which is exactly what Bubble Sort performs.
 */

export function countInversions(values: readonly number[]): number {
  let inversions = 0;
  for (let left = 0; left < values.length; left += 1) {
    for (let right = left + 1; right < values.length; right += 1) {
      if ((values[left] ?? 0) > (values[right] ?? 0)) {
        inversions += 1;
      }
    }
  }
  return inversions;
}

export function swapNeighbours(values: readonly number[], leftIndex: number): number[] {
  if (leftIndex < 0 || leftIndex >= values.length - 1) {
    return [...values];
  }
  const next = [...values];
  const left = next[leftIndex] as number;
  next[leftIndex] = next[leftIndex + 1] as number;
  next[leftIndex + 1] = left;
  return next;
}

export function isAscending(values: readonly number[]): boolean {
  return values.every((value, index) => index === 0 || (values[index - 1] ?? 0) <= value);
}

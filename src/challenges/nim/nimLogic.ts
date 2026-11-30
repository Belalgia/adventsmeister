/**
 * Misère Nim with one pile: players alternately take 1 to `maxTake` cookies,
 * whoever has to take the last cookie loses.
 * Winning strategy: always leave a number of the form k·(maxTake+1)+1 for the opponent.
 */

export function isValidTake(remaining: number, take: number, maxTake: number): boolean {
  return Number.isInteger(take) && take >= 1 && take <= Math.min(maxTake, remaining);
}

export function optimalTake(remaining: number, maxTake: number): number {
  const cycle = maxTake + 1;
  const ideal = (remaining - 1) % cycle;
  return ideal === 0 ? 1 : ideal;
}

/** True when the player to move can force a win from this position. */
export function isWinningPosition(remaining: number, maxTake: number): boolean {
  return (remaining - 1) % (maxTake + 1) !== 0;
}

import type { Pipe, PipesLevel } from './pipesLogic.ts';

/** "S2" = straight pipe turned twice, "C1" = corner turned once. */
function parse(rows: readonly string[]): Pipe[] {
  return rows.flatMap((row) =>
    row.split(' ').map((token) => ({ kind: token[0] === 'S' ? 'straight' : 'corner', rotation: Number(token[1]) }) as Pipe),
  );
}

/**
 * Door 17: 5 × 5. The cocoa needs at least 14 taps to reach the cup (challengeLogic.test.ts),
 * 18 are allowed.
 */
export const PIPES_LEVEL: PipesLevel = {
  size: 5,
  pipes: parse(['C1 C1 S0 C1 S1', 'S0 C3 C1 S3 S1', 'C1 S3 C2 C1 C1', 'C2 S1 S1 C2 S0', 'S2 C1 S2 S2 C0']),
  maxTurns: 18,
};

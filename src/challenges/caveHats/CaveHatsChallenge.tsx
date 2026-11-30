import type { ChallengeProps } from '../../domain/types.ts';
import { CaveHatsGame } from './CaveHatsGame.tsx';
import { CAVE_ELVES, CAVE_MIN_PER_COLOR } from './caveHatsLevel.ts';

export function CaveHatsChallenge({ onSolved, onFailed }: ChallengeProps) {
  return <CaveHatsGame elves={CAVE_ELVES} minPerColor={CAVE_MIN_PER_COLOR} onSolved={onSolved} onFailed={onFailed} />;
}

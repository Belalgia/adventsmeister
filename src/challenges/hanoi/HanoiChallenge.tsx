import type { ChallengeProps } from '../../domain/types.ts';
import { HanoiGame } from './HanoiGame.tsx';
import { HANOI_DISCS, HANOI_MAX_MOVES } from './hanoiLevel.ts';

export function HanoiChallenge({ onSolved, onFailed }: ChallengeProps) {
  return <HanoiGame discs={HANOI_DISCS} maxMoves={HANOI_MAX_MOVES} onSolved={onSolved} onFailed={onFailed} />;
}

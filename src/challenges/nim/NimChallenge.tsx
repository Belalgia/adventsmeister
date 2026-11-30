import type { ChallengeProps } from '../../domain/types.ts';
import { NimGame } from './NimGame.tsx';
import { NIM_MAX_TAKE, NIM_START } from './nimLevel.ts';

export function NimChallenge({ onSolved, onFailed }: ChallengeProps) {
  return <NimGame start={NIM_START} maxTake={NIM_MAX_TAKE} onSolved={onSolved} onFailed={onFailed} />;
}

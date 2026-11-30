import type { ChallengeProps } from '../../domain/types.ts';
import { CircuitGame } from './CircuitGame.tsx';
import { CIRCUIT_LEVEL } from './circuitLevel.ts';

export function CircuitChallenge({ onSolved, onFailed }: ChallengeProps) {
  return <CircuitGame level={CIRCUIT_LEVEL} onSolved={onSolved} onFailed={onFailed} />;
}

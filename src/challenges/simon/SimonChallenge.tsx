import type { ChallengeProps } from '../../domain/types.ts';
import { SimonGame } from './SimonGame.tsx';
import type { SimonConfig } from './simonLogic.ts';

/** Door 2, validated unchanged: rounds of 3 to 7 bells. */
const CONFIG: SimonConfig = { buttonCount: 4, startLength: 3, finalLength: 7 };

export function SimonChallenge({ onSolved, onFailed }: ChallengeProps) {
  return <SimonGame config={CONFIG} onSolved={onSolved} onFailed={onFailed} />;
}

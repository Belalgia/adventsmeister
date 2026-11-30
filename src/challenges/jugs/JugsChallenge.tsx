import type { ChallengeProps } from '../../domain/types.ts';
import { JugsGame } from './JugsGame.tsx';
import { JUGS_CAPACITIES, JUGS_MAX_STEPS, JUGS_TARGET } from './jugsLevel.ts';

export function JugsChallenge({ onSolved, onFailed }: ChallengeProps) {
  return (
    <JugsGame
      capacities={JUGS_CAPACITIES}
      target={JUGS_TARGET}
      maxSteps={JUGS_MAX_STEPS}
      onSolved={onSolved}
      onFailed={onFailed}
    />
  );
}

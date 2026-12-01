import type { ChallengeProps } from '../../domain/types.ts';
import { LightsOutGame } from './LightsOutGame.tsx';
import { LIGHTS_OUT_LEVEL as LEVEL } from './lightsOutLevel.ts';

export function LightsOutChallenge({ onSolved, onFailed }: ChallengeProps) {
  return (
    <LightsOutGame
      size={LEVEL.size}
      startPresses={LEVEL.startPresses}
      maxMoves={LEVEL.maxMoves}
      timeLimitMs={LEVEL.timeLimitMs}
      onSolved={onSolved}
      onFailed={onFailed}
    />
  );
}

import type { ChallengeProps } from '../../domain/types.ts';
import { LightsOutGame } from './LightsOutGame.tsx';
import { LIGHTS_OUT_MAX_MOVES, LIGHTS_OUT_SIZE, LIGHTS_OUT_START_PRESSES } from './lightsOutLevel.ts';

export function LightsOutChallenge({ onSolved, onFailed }: ChallengeProps) {
  return (
    <LightsOutGame
      size={LIGHTS_OUT_SIZE}
      startPresses={LIGHTS_OUT_START_PRESSES}
      maxMoves={LIGHTS_OUT_MAX_MOVES}
      onSolved={onSolved}
      onFailed={onFailed}
    />
  );
}

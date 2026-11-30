import type { ChallengeProps } from '../../domain/types.ts';
import { BridgeGame } from './BridgeGame.tsx';
import { BRIDGE_LIMIT, BRIDGE_TIME_LIMIT_MS, BRIDGE_TIMES } from './bridgeLevel.ts';

export function BridgeChallenge({ onSolved, onFailed }: ChallengeProps) {
  return (
    <BridgeGame
      times={BRIDGE_TIMES}
      limit={BRIDGE_LIMIT}
      timeLimitMs={BRIDGE_TIME_LIMIT_MS}
      onSolved={onSolved}
      onFailed={onFailed}
    />
  );
}

import type { ChallengeProps } from '../../domain/types.ts';
import { CaesarWheelGame } from './CaesarWheelGame.tsx';
import { CAESAR_CIPHERTEXT, CAESAR_MAX_TURNS, CAESAR_PLAINTEXT } from './caesarWheelLevel.ts';

export function CaesarWheelChallenge({ onSolved, onFailed }: ChallengeProps) {
  return (
    <CaesarWheelGame
      ciphertext={CAESAR_CIPHERTEXT}
      plaintext={CAESAR_PLAINTEXT}
      maxTurns={CAESAR_MAX_TURNS}
      onSolved={onSolved}
      onFailed={onFailed}
    />
  );
}

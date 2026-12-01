import type { ChallengeProps } from '../../domain/types.ts';
import { SimonGame } from './SimonGame.tsx';
import { MORGEN_KOMMT_SONG, SONG_SIMON_CONFIG } from './simonSong.ts';

/** Door 2: the bells play "Morgen kommt der Weihnachtsmann", a little more every round. */
export function SimonChallenge({ onSolved, onFailed }: ChallengeProps) {
  return <SimonGame config={SONG_SIMON_CONFIG} song={MORGEN_KOMMT_SONG} onSolved={onSolved} onFailed={onFailed} />;
}

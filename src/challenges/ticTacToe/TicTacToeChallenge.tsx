import { useEffect, useRef, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './ticTacToe.css';
import { bestElfMove, emptyBoard, outcomeOf, place } from './ticTacToeLogic.ts';

const ELF_DELAY_MS = 450;
const SYMBOL = { player: '⭐', elf: '🎄' } as const;

export function TicTacToeChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [board, setBoard] = useState(emptyBoard);
  const [elfThinking, setElfThinking] = useState(false);
  const reported = useRef(false);
  const elfTimer = useRef<number | undefined>(undefined);
  const outcome = outcomeOf(board);

  useEffect(() => () => window.clearTimeout(elfTimer.current), []);

  useEffect(() => {
    if (outcome === null || reported.current) {
      return;
    }
    reported.current = true;
    if (outcome === 'elf') {
      onFailed();
    } else {
      onSolved();
    }
  }, [outcome, onSolved, onFailed]);

  function handleTap(index: number) {
    if (elfThinking || outcome !== null || board[index] !== null) {
      return;
    }
    playSound('tap');
    const afterPlayer = place(board, index, 'player');
    setBoard(afterPlayer);
    if (outcomeOf(afterPlayer) !== null) {
      return;
    }
    setElfThinking(true);
    elfTimer.current = window.setTimeout(() => {
      setBoard((current) => place(current, bestElfMove(current), 'elf'));
      setElfThinking(false);
    }, ELF_DELAY_MS);
  }

  const statusText =
    outcome === 'player'
      ? 'Gewonnen!'
      : outcome === 'draw'
        ? 'Unentschieden, geschafft!'
        : outcome === 'elf'
          ? 'Der Wichtel hat gewonnen.'
          : elfThinking
            ? 'Der Wichtel überlegt …'
            : 'Du bist dran (⭐).';

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Du: ⭐ · Wichtel: 🎄</span>
        <span>{statusText}</span>
      </div>
      <div className="ttt-grid challenge-board">
        {board.map((cell, index) => (
          <button
            key={index}
            type="button"
            className="ttt-cell challenge-tile"
            onClick={() => handleTap(index)}
            aria-label={cell ? `Feld ${index + 1}: ${cell === 'player' ? 'Stern' : 'Baum'}` : `Feld ${index + 1}: frei`}
          >
            {cell ? SYMBOL[cell] : ''}
          </button>
        ))}
      </div>
    </div>
  );
}

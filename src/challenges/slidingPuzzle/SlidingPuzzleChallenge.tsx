import { useEffect, useState } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './slidingPuzzle.css';
import { canMove, isSolvedTiles, moveTile, shuffledTiles } from './slidingLogic.ts';

const SIZE = 3;
const SHUFFLE_MOVES = 40;

export function SlidingPuzzleChallenge({ onSolved }: ChallengeProps) {
  const [tiles, setTiles] = useState(() => shuffledTiles(SIZE, SHUFFLE_MOVES, createRandom(seedFromClock())));
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (isSolvedTiles(tiles)) {
      onSolved();
    }
  }, [tiles, onSolved]);

  function handleTap(index: number) {
    if (!canMove(tiles, SIZE, index)) {
      return;
    }
    playSound('tap');
    setTiles(moveTile(tiles, SIZE, index));
    setMoves((count) => count + 1);
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Züge: {moves}</span>
        <span>Ziel: 1 bis 8 der Reihe nach</span>
      </div>
      <div className="sliding-grid challenge-board">
        {tiles.map((tile, index) =>
          tile === 0 ? (
            <div key="empty" className="sliding-empty" aria-hidden="true" />
          ) : (
            <button
              key={tile}
              type="button"
              className={`sliding-tile challenge-tile ${tile % 2 === 0 ? 'sliding-tile--even' : ''}`}
              onClick={() => handleTap(index)}
              aria-label={`Plättchen ${tile}`}
            >
              {tile}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

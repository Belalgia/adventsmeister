import { useEffect, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './slidingPuzzle.css';
import { SLIDING_MAX_MOVES, SLIDING_SIZE as SIZE, SLIDING_START } from './slidingLevel.ts';
import { canMove, isSolvedTiles, moveTile } from './slidingLogic.ts';

export function SlidingPuzzleChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [tiles, setTiles] = useState(SLIDING_START);
  const [moves, setMoves] = useState(0);
  const solved = isSolvedTiles(tiles);
  const outOfMoves = !solved && moves >= SLIDING_MAX_MOVES;

  useEffect(() => {
    if (solved) {
      onSolved();
    } else if (outOfMoves) {
      onFailed();
    }
  }, [solved, outOfMoves, onSolved, onFailed]);

  function handleTap(index: number) {
    if (solved || outOfMoves || !canMove(tiles, SIZE, index)) {
      return;
    }
    playSound('tap');
    setTiles(moveTile(tiles, SIZE, index));
    setMoves((count) => count + 1);
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Züge: {moves} / {SLIDING_MAX_MOVES}
        </span>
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

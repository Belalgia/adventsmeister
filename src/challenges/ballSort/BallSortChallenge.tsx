import { useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './ballSort.css';
import { BALL_SORT_MAX_SWAPS, BALL_SORT_START } from './ballSortLevel.ts';
import { isAscending, swapNeighbours } from './ballSortLogic.ts';

const BALL_COLORS = ['#a8262b', '#1e5a43', '#e2b04a', '#4a7fd4', '#8e4fb5', '#d9772b'];

export function BallSortChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [balls, setBalls] = useState<number[]>(() => [...BALL_SORT_START]);
  const [swaps, setSwaps] = useState(0);
  const [finished, setFinished] = useState(false);

  function swap(leftIndex: number) {
    if (finished) {
      return;
    }
    playSound('tap');
    const next = swapNeighbours(balls, leftIndex);
    const used = swaps + 1;
    setBalls(next);
    setSwaps(used);
    if (isAscending(next)) {
      setFinished(true);
      onSolved();
    } else if (used >= BALL_SORT_MAX_SWAPS) {
      setFinished(true);
      onFailed();
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Tausche: {swaps} / {BALL_SORT_MAX_SWAPS}
        </span>
        <span>Ziel: 1 bis 6</span>
      </div>
      <div className="ballsort-row challenge-board">
        {balls.map((ball, index) => (
          <div key={ball} className="ballsort-item">
            <span className="ballsort-ball" style={{ background: BALL_COLORS[ball - 1] }}>
              {ball}
            </span>
            {index < balls.length - 1 ? (
              <button
                type="button"
                className="ballsort-swap"
                onClick={() => swap(index)}
                disabled={finished}
                aria-label={`${ball} und ${balls[index + 1]} tauschen`}
              >
                ⇄
              </button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

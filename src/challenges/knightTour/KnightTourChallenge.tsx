import { useEffect, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import '../shared/challenge.css';
import './knightTour.css';
import { KNIGHT_TOUR_LEVEL as LEVEL } from './knightTourLevel.ts';
import { nextJumps, sameSquare, type Square } from './knightTourLogic.ts';

/** Jump with the knight (here: a reindeer) onto every field exactly once. */
export function KnightTourChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [tour, setTour] = useState<Square[]>([LEVEL.start]);
  const options = nextJumps(LEVEL.size, tour);
  const won = tour.length === LEVEL.size * LEVEL.size;
  const stuck = !won && options.length === 0;
  const remainingMs = useCountdown(LEVEL.timeLimitMs, onFailed, !won);

  useEffect(() => {
    if (won) {
      const timer = window.setTimeout(onSolved, 600);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [won, onSolved]);

  function jump(square: Square) {
    if (won || !options.some((option) => sameSquare(option, square))) {
      return;
    }
    playSound('tap');
    setTour([...tour, square]);
  }

  function undo() {
    if (won || tour.length <= 1) {
      return;
    }
    playSound('wrongKey');
    setTour(tour.slice(0, -1));
  }

  function restart() {
    if (won) {
      return;
    }
    playSound('wrongKey');
    setTour([LEVEL.start]);
  }

  const end = tour[tour.length - 1];

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Felder: {tour.length} / {LEVEL.size * LEVEL.size}
        </span>
        <Countdown remainingMs={remainingMs} />
      </div>
      <div className="knight-board challenge-board" style={{
          gridTemplateColumns: `repeat(${LEVEL.size}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${LEVEL.size}, minmax(0, 1fr))`,
        }}>
        {Array.from({ length: LEVEL.size * LEVEL.size }, (_, index) => {
          const square = { row: Math.floor(index / LEVEL.size), column: index % LEVEL.size };
          const step = tour.findIndex((visited) => sameSquare(visited, square));
          const isEnd = end !== undefined && sameSquare(end, square);
          const reachable = options.some((option) => sameSquare(option, square));
          const dark = (square.row + square.column) % 2 === 1;
          return (
            <button
              key={index}
              type="button"
              className={[
                'knight-square',
                dark ? 'knight-square--dark' : '',
                step !== -1 ? 'knight-square--visited' : '',
                reachable ? 'knight-square--reachable' : '',
              ].join(' ')}
              onClick={() => jump(square)}
              aria-label={`Feld ${square.row + 1}-${square.column + 1}`}
            >
              {isEnd ? '🦌' : step !== -1 ? step + 1 : ''}
            </button>
          );
        })}
      </div>
      <p className="knight-hint">
        {stuck ? 'Kein Sprung mehr möglich. Nimm Sprünge zurück oder fang neu an.' : 'Springe auf ein leuchtendes Feld.'}
      </p>
      <div className="challenge-actions">
        <Button variant="secondary" onClick={undo} disabled={won || tour.length <= 1}>
          Sprung zurücknehmen
        </Button>
        <Button variant="secondary" onClick={restart} disabled={won || tour.length <= 1}>
          Neu anfangen
        </Button>
      </div>
    </div>
  );
}

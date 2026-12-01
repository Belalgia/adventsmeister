import { useEffect, useMemo, useState } from 'react';
import { playSound } from '../../services/sound/soundService.ts';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import '../shared/challenge.css';
import './lightsOut.css';
import { createFromPresses, isAllOff, toggleAt } from './lightsOutLogic.ts';

interface LightsOutGameProps {
  size: number;
  /** The start position is made by pressing these cells, so it is always solvable. */
  startPresses: readonly number[];
  /** Moves allowed; without it the number of moves is free. */
  maxMoves?: number;
  /** Optional time limit; without it the game has no clock. */
  timeLimitMs?: number;
  onSolved: () => void;
  onFailed: () => void;
}

/** Tapping a ball toggles it and its direct neighbours; switch all of them off. */
export function LightsOutGame({ size, startPresses, maxMoves, timeLimitMs, onSolved, onFailed }: LightsOutGameProps) {
  const start = useMemo(() => createFromPresses(size, startPresses), [size, startPresses]);
  const [grid, setGrid] = useState(start);
  const [moves, setMoves] = useState(0);
  const solved = isAllOff(grid);
  const outOfMoves = !solved && maxMoves !== undefined && moves >= maxMoves;
  const remainingMs = useCountdown(timeLimitMs ?? 0, onFailed, timeLimitMs !== undefined && !solved && !outOfMoves);

  useEffect(() => {
    if (solved) {
      onSolved();
    } else if (outOfMoves) {
      onFailed();
    }
  }, [solved, outOfMoves, onSolved, onFailed]);

  function handleTap(index: number) {
    if (solved || outOfMoves) {
      return;
    }
    playSound('tap');
    setGrid((current) => toggleAt(current, size, index));
    setMoves((count) => count + 1);
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Züge: {moves}
          {maxMoves !== undefined ? ` / ${maxMoves}` : ''}
        </span>
        {timeLimitMs !== undefined ? (
          <Countdown remainingMs={remainingMs} />
        ) : (
          <span>Leuchtend: {grid.filter(Boolean).length}</span>
        )}
      </div>
      <div className="lights-grid challenge-board" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
        {grid.map((on, index) => (
          <button
            key={index}
            type="button"
            className={`lights-ball ${on ? 'lights-ball--on' : ''}`}
            onClick={() => handleTap(index)}
            aria-label={`Kugel ${index + 1}, ${on ? 'leuchtet' : 'aus'}`}
            aria-pressed={on}
          />
        ))}
      </div>
    </div>
  );
}

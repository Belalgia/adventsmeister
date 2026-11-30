import { useEffect, useMemo, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './lightsOut.css';
import { createFromPresses, isAllOff, toggleAt } from './lightsOutLogic.ts';

const SIZE = 3;
const START_PRESSES = [0, 4, 8];

export function LightsOutChallenge({ onSolved }: ChallengeProps) {
  const start = useMemo(() => createFromPresses(SIZE, START_PRESSES), []);
  const [grid, setGrid] = useState(start);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (isAllOff(grid)) {
      onSolved();
    }
  }, [grid, onSolved]);

  function handleTap(index: number) {
    playSound('tap');
    setGrid((current) => toggleAt(current, SIZE, index));
    setMoves((count) => count + 1);
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Züge: {moves}</span>
        <span>Leuchtend: {grid.filter(Boolean).length}</span>
      </div>
      <div className="lights-grid challenge-board" style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))` }}>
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
      <div className="challenge-actions">
        <Button
          variant="secondary"
          onClick={() => {
            setGrid(start);
            setMoves(0);
          }}
        >
          Neu starten
        </Button>
      </div>
    </div>
  );
}

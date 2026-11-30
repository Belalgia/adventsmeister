import { useEffect, useMemo, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import '../shared/challenge.css';
import './takuzu.css';
import { TAKUZU_PUZZLE, TAKUZU_SIZE, TAKUZU_TIME_LIMIT_MS } from './takuzuLevel.ts';
import { faultyLines, isTakuzuSolved, parseTakuzu, type FaultyLines, type TakuzuCell } from './takuzuLogic.ts';

const SYMBOLS = { 0: '★', 1: '❄' } as const;

function nextValue(cell: TakuzuCell): TakuzuCell {
  if (cell === null) {
    return 0;
  }
  if (cell === 0) {
    return 1;
  }
  return null;
}

/**
 * No live hints: mistakes only show after tapping "Prüfen", and only as a reddish row or column,
 * without saying what is wrong. Under the time limit every check costs time.
 */
export function TakuzuChallenge({ onSolved, onFailed }: ChallengeProps) {
  const givens = useMemo(() => parseTakuzu(TAKUZU_PUZZLE), []);
  const [grid, setGrid] = useState(givens);
  const [checked, setChecked] = useState<FaultyLines | null>(null);
  const solved = isTakuzuSolved(grid, TAKUZU_SIZE);
  const remainingMs = useCountdown(TAKUZU_TIME_LIMIT_MS, onFailed, !solved);

  useEffect(() => {
    if (solved) {
      onSolved();
    }
  }, [solved, onSolved]);

  function handleTap(index: number) {
    if (givens[index] !== null || solved || remainingMs === 0) {
      return;
    }
    playSound('tap');
    setChecked(null);
    setGrid((current) => current.map((cell, cellIndex) => (cellIndex === index ? nextValue(cell) : cell)));
  }

  function handleCheck() {
    const faults = faultyLines(grid, TAKUZU_SIZE);
    if (faults.rows.length > 0 || faults.columns.length > 0) {
      playSound('wrongKey');
    }
    setChecked(faults);
  }

  function isFaulty(index: number): boolean {
    if (!checked) {
      return false;
    }
    const row = Math.floor(index / TAKUZU_SIZE);
    const column = index % TAKUZU_SIZE;
    return checked.rows.includes(row) || checked.columns.includes(column);
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Tippen: leer → ★ → ❄</span>
        <Countdown remainingMs={remainingMs} />
      </div>
      <div className="takuzu-grid challenge-board">
        {grid.map((cell, index) => {
          const fixed = givens[index] !== null;
          const classes = [
            'takuzu-cell',
            fixed ? 'takuzu-cell--fixed' : '',
            cell === 1 ? 'takuzu-cell--flake' : '',
            isFaulty(index) ? 'takuzu-cell--faulty' : '',
          ].join(' ');
          return (
            <button
              key={index}
              type="button"
              className={classes}
              onClick={() => handleTap(index)}
              aria-label={`Feld ${index + 1}: ${cell === null ? 'leer' : cell === 0 ? 'Stern' : 'Schneeflocke'}`}
            >
              {cell === null ? '' : SYMBOLS[cell]}
            </button>
          );
        })}
      </div>
      <div className="challenge-actions">
        <Button variant="secondary" onClick={() => setGrid(givens)} disabled={solved}>
          Leeren
        </Button>
        <Button onClick={handleCheck} disabled={solved}>
          Prüfen
        </Button>
      </div>
    </div>
  );
}

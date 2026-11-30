import { useEffect, useMemo, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './takuzu.css';
import { TAKUZU_PUZZLE, TAKUZU_SIZE } from './takuzuLevel.ts';
import { isTakuzuSolved, isValidSoFar, parseTakuzu, type TakuzuCell } from './takuzuLogic.ts';

const SYMBOLS = { 0: '★', 1: '❄' } as const;

function nextValue(cell: TakuzuCell): TakuzuCell {
  if (cell === null) return 0;
  if (cell === 0) return 1;
  return null;
}

export function TakuzuChallenge({ onSolved }: ChallengeProps) {
  const givens = useMemo(() => parseTakuzu(TAKUZU_PUZZLE), []);
  const [grid, setGrid] = useState(givens);
  const solved = isTakuzuSolved(grid, TAKUZU_SIZE);
  const conflict = !isValidSoFar(grid, TAKUZU_SIZE);

  useEffect(() => {
    if (solved) {
      onSolved();
    }
  }, [solved, onSolved]);

  function handleTap(index: number) {
    if (givens[index] !== null || solved) {
      return;
    }
    playSound('tap');
    setGrid((current) => current.map((cell, cellIndex) => (cellIndex === index ? nextValue(cell) : cell)));
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Tippen: leer → ★ → ❄</span>
        <span className={conflict ? 'takuzu-conflict' : ''}>{conflict ? 'Da stimmt etwas nicht' : ''}</span>
      </div>
      <div className="takuzu-grid challenge-board">
        {grid.map((cell, index) => {
          const fixed = givens[index] !== null;
          return (
            <button
              key={index}
              type="button"
              className={`takuzu-cell ${fixed ? 'takuzu-cell--fixed' : ''} ${cell === 1 ? 'takuzu-cell--flake' : ''}`}
              onClick={() => handleTap(index)}
              aria-label={`Feld ${index + 1}: ${cell === null ? 'leer' : cell === 0 ? 'Stern' : 'Schneeflocke'}`}
            >
              {cell === null ? '' : SYMBOLS[cell]}
            </button>
          );
        })}
      </div>
      <div className="challenge-actions">
        <Button variant="secondary" onClick={() => setGrid(givens)}>
          Leeren
        </Button>
      </div>
    </div>
  );
}

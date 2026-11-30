import { useEffect, useMemo, useState } from 'react';
import { cluesOf, gridFromPattern } from '../../core/nonogram/nonogram.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { nextCellState, type NonogramCellState } from '../../core/nonogram/cellState.ts';
import { NonogramBoard } from '../../ui/NonogramBoard.tsx';
import '../shared/challenge.css';
import { MINI_NONOGRAM_PATTERN } from './miniNonogramLevel.ts';

export function MiniNonogramChallenge({ onSolved }: ChallengeProps) {
  const solution = useMemo(() => gridFromPattern(MINI_NONOGRAM_PATTERN), []);
  const clues = useMemo(() => cluesOf(solution), [solution]);
  const size = solution.length;
  const [cells, setCells] = useState<NonogramCellState[]>(() => Array<NonogramCellState>(size * size).fill(0));

  const solved = cells.every((cell, index) => (cell === 1) === (solution[Math.floor(index / size)]?.[index % size] ?? false));

  useEffect(() => {
    if (solved) {
      const timer = window.setTimeout(onSolved, 600);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [solved, onSolved]);

  function toggle(index: number) {
    playSound('tap');
    setCells((current) => current.map((cell, cellIndex) => (cellIndex === index ? nextCellState(cell) : cell)));
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Tippen: leer → ausmalen → ×</span>
      </div>
      <NonogramBoard
        rowCount={size}
        columnCount={size}
        cells={cells}
        onToggle={toggle}
        disabled={solved}
        rowLabels={clues.rows.map((clue) => clue.join(' '))}
        columnLabels={clues.columns.map((clue) =>
          clue.map((value, index) => (
            <span key={index}>
              {value}
              <br />
            </span>
          )),
        )}
      />
      <div className="challenge-actions">
        <Button variant="secondary" onClick={() => setCells(cells.map(() => 0))} disabled={solved}>
          Leeren
        </Button>
      </div>
    </div>
  );
}

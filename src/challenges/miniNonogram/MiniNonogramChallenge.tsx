import { useEffect, useMemo, useState } from 'react';
import { cluesOf, gridFromPattern } from '../../core/nonogram/nonogram.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { nextCellState, type NonogramCellState } from '../../core/nonogram/cellState.ts';
import { NonogramBoard } from '../../ui/NonogramBoard.tsx';
import '../shared/challenge.css';
import { MINI_NONOGRAM_MAX_MISTAKES, MINI_NONOGRAM_PATTERN } from './miniNonogramLevel.ts';

export function MiniNonogramChallenge({ onSolved, onFailed }: ChallengeProps) {
  const solution = useMemo(() => gridFromPattern(MINI_NONOGRAM_PATTERN), []);
  const clues = useMemo(() => cluesOf(solution), [solution]);
  const size = solution.length;
  const [cells, setCells] = useState<NonogramCellState[]>(() => Array<NonogramCellState>(size * size).fill(0));
  const [mistakes, setMistakes] = useState(0);

  const belongsToPicture = (index: number) => solution[Math.floor(index / size)]?.[index % size] ?? false;
  const solved = cells.every((cell, index) => (cell === 1) === belongsToPicture(index));
  const failed = mistakes >= MINI_NONOGRAM_MAX_MISTAKES;

  useEffect(() => {
    if (solved) {
      const timer = window.setTimeout(onSolved, 600);
      return () => window.clearTimeout(timer);
    }
    if (failed) {
      onFailed();
    }
    return undefined;
  }, [solved, failed, onSolved, onFailed]);

  function toggle(index: number) {
    const current = cells[index] ?? 0;
    const next = nextCellState(current);
    playSound('tap');
    if (next === 1 && !belongsToPicture(index)) {
      // Painting a wrong cell counts as a mistake; the cell is crossed out instead.
      playSound('wrongKey');
      setMistakes((count) => count + 1);
      setCells(cells.map((cell, cellIndex) => (cellIndex === index ? 2 : cell)));
      return;
    }
    setCells(cells.map((cell, cellIndex) => (cellIndex === index ? next : cell)));
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Tippen: leer → ausmalen → ×</span>
        <span>
          Fehler: {mistakes} / {MINI_NONOGRAM_MAX_MISTAKES}
        </span>
      </div>
      <NonogramBoard
        rowCount={size}
        columnCount={size}
        cells={cells}
        onToggle={toggle}
        disabled={solved || failed}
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
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import { cluesOf, gridFromPattern } from '../../core/nonogram/nonogram.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { nextCellState, type NonogramCellState } from '../../core/nonogram/cellState.ts';
import { NonogramBoard } from '../../ui/NonogramBoard.tsx';
import '../shared/challenge.css';
import { MINI_NONOGRAM_LEVEL, TREE_NONOGRAM_LEVEL, type MiniNonogramLevel } from './miniNonogramLevel.ts';

/** Door 20: the 10 × 10 present. */
export function MiniNonogramChallenge(props: ChallengeProps) {
  return <MiniNonogramGame level={MINI_NONOGRAM_LEVEL} {...props} />;
}

/** Door 4: the little tree, single-number clues only, against the clock. */
export function TreeNonogramChallenge(props: ChallengeProps) {
  return <MiniNonogramGame level={TREE_NONOGRAM_LEVEL} {...props} />;
}

function MiniNonogramGame({ level, onSolved, onFailed }: ChallengeProps & { level: MiniNonogramLevel }) {
  const solution = useMemo(() => gridFromPattern(level.pattern), [level]);
  const clues = useMemo(() => cluesOf(solution), [solution]);
  const rowCount = solution.length;
  const columnCount = solution[0]?.length ?? 0;
  const [cells, setCells] = useState<NonogramCellState[]>(() => Array<NonogramCellState>(rowCount * columnCount).fill(0));
  const [mistakes, setMistakes] = useState(0);

  const belongsToPicture = (index: number) => solution[Math.floor(index / columnCount)]?.[index % columnCount] ?? false;
  const solved = cells.every((cell, index) => (cell === 1) === belongsToPicture(index));
  const failed = level.maxMistakes !== undefined && mistakes >= level.maxMistakes;
  const remainingMs = useCountdown(level.timeLimitMs ?? 0, onFailed, level.timeLimitMs !== undefined && !solved && !failed);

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
    if (level.paintOnly) {
      playSound('tap');
      setCells(cells.map((cell, cellIndex) => (cellIndex === index ? (cell === 1 ? 0 : 1) : cell)));
      return;
    }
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
        <span>{level.paintOnly ? 'Tippen: ausmalen oder wieder leeren' : 'Tippen: leer → ausmalen → ×'}</span>
        {level.maxMistakes !== undefined ? (
          <span>
            Fehler: {mistakes} / {level.maxMistakes}
          </span>
        ) : null}
        {level.timeLimitMs !== undefined ? <Countdown remainingMs={remainingMs} /> : null}
      </div>
      <NonogramBoard
        rowCount={rowCount}
        columnCount={columnCount}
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

import { useEffect, useMemo, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './sokoban.css';
import { SOKOBAN_LEVEL, SOKOBAN_MAX_STEPS } from './sokobanLevel.ts';
import { directionTo, isSokobanSolved, key, move, parseLevel, type Direction, type SokobanState } from './sokobanLogic.ts';

export function SokobanChallenge({ onSolved, onFailed }: ChallengeProps) {
  const { level, state: start } = useMemo(() => parseLevel(SOKOBAN_LEVEL), []);
  const [history, setHistory] = useState<SokobanState[]>([start]);
  /** Every step counts, also the ones taken back with "Rückgängig". */
  const [steps, setSteps] = useState(0);
  const state = history[history.length - 1] ?? start;
  const solved = isSokobanSolved(level, state);
  const outOfSteps = !solved && steps >= SOKOBAN_MAX_STEPS;

  useEffect(() => {
    if (solved) {
      onSolved();
    } else if (outOfSteps) {
      onFailed();
    }
  }, [solved, outOfSteps, onSolved, onFailed]);

  function step(direction: Direction) {
    if (solved || outOfSteps) {
      return;
    }
    const next = move(level, state, direction);
    if (next !== state) {
      playSound('tap');
      setHistory([...history, next]);
      setSteps((count) => count + 1);
    }
  }

  function handleCell(row: number, column: number) {
    const direction = directionTo(state.player, { row, column });
    if (direction) {
      step(direction);
    }
  }

  const cells = Array.from({ length: level.rows * level.columns }, (_, cellIndex) => {
    const row = Math.floor(cellIndex / level.columns);
    const column = cellIndex % level.columns;
    const id = key({ row, column });
    const isWall = level.walls.has(id);
    const isTarget = level.targets.has(id);
    const hasBox = state.boxes.has(id);
    const isPlayer = state.player.row === row && state.player.column === column;
    const content = isPlayer ? '🧝' : hasBox ? '🎁' : '';
    const classes = [
      'sokoban-cell',
      isWall ? 'sokoban-cell--wall' : '',
      isTarget ? 'sokoban-cell--target' : '',
      hasBox && isTarget ? 'sokoban-cell--done' : '',
    ].join(' ');
    return (
      <button
        key={id}
        type="button"
        className={classes}
        onClick={() => handleCell(row, column)}
        disabled={isWall}
        aria-label={isWall ? 'Wand' : isPlayer ? 'Wichtel' : hasBox ? 'Geschenk' : isTarget ? 'Ziel' : 'Boden'}
      >
        {content}
      </button>
    );
  });

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Schritte: {steps} / {SOKOBAN_MAX_STEPS}
        </span>
        <span>Tippe neben den Wichtel</span>
      </div>
      <div
        className="sokoban-grid challenge-board"
        style={{ gridTemplateColumns: `repeat(${level.columns}, minmax(0, 1fr))` }}
      >
        {cells}
      </div>
      <div className="sokoban-pad">
        <Button variant="secondary" aria-label="Hoch" onClick={() => step('up')}>▲</Button>
        <div className="sokoban-pad__row">
          <Button variant="secondary" aria-label="Links" onClick={() => step('left')}>◀</Button>
          <Button variant="secondary" aria-label="Runter" onClick={() => step('down')}>▼</Button>
          <Button variant="secondary" aria-label="Rechts" onClick={() => step('right')}>▶</Button>
        </div>
      </div>
      <div className="challenge-actions">
        <Button variant="secondary" onClick={() => setHistory(history.slice(0, -1))} disabled={history.length <= 1}>
          Rückgängig
        </Button>
      </div>
    </div>
  );
}

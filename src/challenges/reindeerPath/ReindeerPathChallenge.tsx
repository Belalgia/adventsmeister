import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import '../shared/challenge.css';
import './reindeerPath.css';
import { REINDEER_PATH_LEVEL as LEVEL } from './reindeerPathLevel.ts';
import { canExtend, checkpointNumber, isComplete, sameCell, type Cell } from './reindeerPathLogic.ts';

/** Reads the field under the finger; while dragging, touch events keep reporting the start element. */
function cellAtPoint(x: number, y: number): Cell | null {
  const element = document.elementFromPoint(x, y);
  const field = element instanceof HTMLElement ? element.closest<HTMLElement>('[data-row]') : null;
  if (!field) {
    return null;
  }
  return { row: Number(field.dataset.row), column: Number(field.dataset.column) };
}

/** Draw one line through every field, passing the numbers in order. */
export function ReindeerPathChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [path, setPath] = useState<Cell[]>([]);
  // Pointer events can arrive faster than React renders; the ref always holds the newest path.
  const pathRef = useRef<Cell[]>([]);
  const dragging = useRef(false);
  const solved = isComplete(LEVEL, path);
  const remainingMs = useCountdown(LEVEL.timeLimitMs, onFailed, !solved);

  useEffect(() => {
    if (solved) {
      const timer = window.setTimeout(onSolved, 600);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [solved, onSolved]);

  /** Moves the end of the path to `cell`: one step forward, one step back, or cut back to a visited field. */
  function reach(cell: Cell) {
    if (solved) {
      return;
    }
    const current = pathRef.current;
    const visitedAt = current.findIndex((visited) => sameCell(visited, cell));
    let next = current;
    if (visitedAt !== -1 && visitedAt !== current.length - 1) {
      next = current.slice(0, visitedAt + 1);
    } else if (visitedAt === -1 && canExtend(LEVEL, current, cell)) {
      playSound('tap');
      next = [...current, cell];
    }
    if (next !== current) {
      pathRef.current = next;
      setPath(next);
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    const cell = cellAtPoint(event.clientX, event.clientY);
    if (cell) {
      dragging.current = true;
      reach(cell);
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging.current) {
      return;
    }
    const cell = cellAtPoint(event.clientX, event.clientY);
    if (cell) {
      reach(cell);
    }
  }

  const stopDragging = () => {
    dragging.current = false;
  };

  const centre = (cell: Cell) => `${cell.column + 0.5},${cell.row + 0.5}`;

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Felder: {path.length} / {LEVEL.size * LEVEL.size}
        </span>
        <Countdown remainingMs={remainingMs} />
      </div>
      <div
        className="zip-board challenge-board"
        style={{ '--size': LEVEL.size } as CSSProperties}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
      >
        {Array.from({ length: LEVEL.size * LEVEL.size }, (_, index) => {
          const cell = { row: Math.floor(index / LEVEL.size), column: index % LEVEL.size };
          const number = checkpointNumber(LEVEL, cell);
          const visited = path.some((visitedCell) => sameCell(visitedCell, cell));
          return (
            <div key={index} className={`zip-cell ${visited ? 'zip-cell--visited' : ''}`} data-row={cell.row} data-column={cell.column}>
              {number !== null ? <span className="zip-cell__number">{number}</span> : null}
            </div>
          );
        })}
        <svg className="zip-board__path" viewBox={`0 0 ${LEVEL.size} ${LEVEL.size}`} aria-hidden="true">
          <polyline points={path.map(centre).join(' ')} />
        </svg>
      </div>
      <p className="zip-hint">Zieh von der 1 los. Zurückziehen nimmt Felder wieder weg.</p>
    </div>
  );
}

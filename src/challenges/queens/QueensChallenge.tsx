import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { SantaHatIcon } from '../../ui/icons.tsx';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import '../shared/challenge.css';
import './queens.css';
import { QUEENS_COLORS, QUEENS_LEVEL, QUEENS_TIME_LIMIT_MS } from './queensLevel.ts';
import { checkQueens, crownsOf, doubleTap, singleTap, swipeMark, type QueensCell } from './queensLogic.ts';

const DOUBLE_TAP_MS = 300;
const { size, regions } = QUEENS_LEVEL;

const FAILURE_TEXT = {
  count: 'Es fehlen noch Mützen.',
  line: 'Eine Zeile oder Spalte hat mehr als eine Mütze.',
  region: 'Ein Farbfeld hat mehr als eine Mütze.',
  touch: 'Zwei Mützen berühren sich.',
} as const;

interface TapMemory {
  index: number;
  time: number;
  before: QueensCell;
}

interface DragState {
  active: boolean;
  startIndex: number;
  lastIndex: number;
  moved: boolean;
}

const REGION_EDGE = '2.5px solid #2A1810';
const CELL_EDGE = '1px solid rgba(42, 24, 16, 0.3)';

export function QueensChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [cells, setCells] = useState<QueensCell[]>(() => Array<QueensCell>(size * size).fill('empty'));
  const [message, setMessage] = useState('');
  const [solved, setSolved] = useState(false);
  const remainingMs = useCountdown(QUEENS_TIME_LIMIT_MS, onFailed, !solved);
  const locked = solved || remainingMs === 0;
  const lastTap = useRef<TapMemory | null>(null);
  const drag = useRef<DragState>({ active: false, startIndex: -1, lastIndex: -1, moved: false });

  useEffect(() => {
    if (solved) {
      onSolved();
    }
  }, [solved, onSolved]);

  function update(index: number, change: (cell: QueensCell) => QueensCell) {
    setCells((current) => current.map((cell, cellIndex) => (cellIndex === index ? change(cell) : cell)));
  }

  function handleTap(index: number) {
    const now = Date.now();
    const previous = lastTap.current;
    const isDouble = previous !== null && previous.index === index && now - previous.time < DOUBLE_TAP_MS;
    playSound('tap');
    setMessage('');
    if (isDouble) {
      update(index, () => doubleTap(previous.before));
      lastTap.current = null;
      return;
    }
    lastTap.current = { index, time: now, before: cells[index] ?? 'empty' };
    update(index, singleTap);
  }

  function cellIndexAt(clientX: number, clientY: number): number {
    const element = document.elementFromPoint(clientX, clientY);
    const cell = element?.closest<HTMLElement>('[data-queens-index]');
    return cell ? Number(cell.dataset.queensIndex) : -1;
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (locked) return;
    const index = cellIndexAt(event.clientX, event.clientY);
    if (index < 0) return;
    drag.current = { active: true, startIndex: index, lastIndex: index, moved: false };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state.active) return;
    const index = cellIndexAt(event.clientX, event.clientY);
    if (index < 0 || index === state.lastIndex) return;
    if (!state.moved) {
      state.moved = true;
      update(state.startIndex, swipeMark);
    }
    update(index, swipeMark);
    state.lastIndex = index;
  }

  function onPointerUp() {
    const state = drag.current;
    if (!state.active) return;
    if (!state.moved) {
      handleTap(state.startIndex);
    }
    drag.current = { ...state, active: false };
  }

  function check() {
    const result = checkQueens(cells, QUEENS_LEVEL);
    if (result.ok) {
      setSolved(true);
      return;
    }
    setMessage(FAILURE_TEXT[result.reason]);
  }

  const crownCount = crownsOf(cells, size).length;

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Mützen: {crownCount} / {size}
        </span>
        <Countdown remainingMs={remainingMs} />
      </div>
      <div
        className="queens-grid"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${size}, minmax(0, 1fr))` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          drag.current = { ...drag.current, active: false };
        }}
      >
        {cells.map((cell, index) => {
          const row = Math.floor(index / size);
          const column = index % size;
          const region = regions[row]?.[column] ?? 0;
          const color = QUEENS_COLORS[region];
          return (
            <div
              key={index}
              className="queens-cell"
              data-queens-index={index}
              style={{
                background: color?.fill,
                color: color?.ink,
                // Thick dark lines where two regions meet, thin lines inside a region.
                borderRight: column < size - 1 && regions[row]?.[column + 1] !== region ? REGION_EDGE : CELL_EDGE,
                borderBottom: row < size - 1 && regions[row + 1]?.[column] !== region ? REGION_EDGE : CELL_EDGE,
              }}
              role="gridcell"
              aria-label={`Zeile ${row + 1}, Spalte ${column + 1}: ${cell === 'crown' ? 'Mütze' : cell === 'mark' ? 'X' : 'leer'}`}
            >
              {cell === 'crown' ? (
                <span className="queens-cell__content">
                  <SantaHatIcon size={30} />
                </span>
              ) : null}
              {cell === 'mark' ? <span className="queens-cell__content queens-cell__mark">✕</span> : null}
            </div>
          );
        })}
      </div>
      <p className={`challenge-message ${message ? 'challenge-message--error' : ''}`} role="alert">
        {message}
      </p>
      <div className="challenge-actions">
        <Button variant="secondary" onClick={() => setCells(cells.map(() => 'empty'))} disabled={locked}>
          Leeren
        </Button>
        <Button onClick={check} disabled={locked}>
          Prüfen
        </Button>
      </div>
    </div>
  );
}

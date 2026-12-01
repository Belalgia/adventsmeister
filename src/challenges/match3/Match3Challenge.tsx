import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './match3.css';
import { MATCH3_LEVEL as LEVEL, MATCH3_PIECES } from './match3Level.ts';
import { areNeighbours, collected, createBoard, hasValidMove, isValidSwap, resolveCascade, swap, type Board, type Drop } from './match3Logic.ts';

const MATCH_FLASH_MS = 220;
const FALL_MS = 320;
const SWIPE_PX = 18;

/** Swap neighbouring pieces to make lines of three. Collect the stars. */
export function Match3Challenge({ onSolved, onFailed }: ChallengeProps) {
  const random = useMemo(() => createRandom(seedFromClock()), []);
  const [board, setBoard] = useState<Board>(() => createBoard(LEVEL.size, LEVEL.kinds, random));
  const [drops, setDrops] = useState<ReadonlyMap<number, number>>(() => new Map());
  const [flashing, setFlashing] = useState<ReadonlySet<number>>(() => new Set());
  const [selected, setSelected] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [moves, setMoves] = useState(0);
  const [stars, setStars] = useState(0);
  const pointerStart = useRef<{ index: number; x: number; y: number } | null>(null);
  const timers = useRef<number[]>([]);

  const won = stars >= LEVEL.target;
  const lost = !won && !busy && moves >= LEVEL.maxMoves;

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);
  useEffect(() => {
    if (won) {
      const timer = window.setTimeout(onSolved, 500);
      return () => window.clearTimeout(timer);
    }
    if (lost) {
      onFailed();
    }
    return undefined;
  }, [won, lost, onSolved, onFailed]);

  function later(action: () => void, ms: number) {
    timers.current.push(window.setTimeout(action, ms));
  }

  /** Swaps, then shows every step of the chain reaction: matched pieces flash, then everything falls. */
  function trySwap(a: number, b: number) {
    setSelected(null);
    if (busy || won || lost || !areNeighbours(board, a, b)) {
      return;
    }
    if (!isValidSwap(board, a, b)) {
      playSound('wrongKey');
      return;
    }
    playSound('tap');
    const swapped = swap(board, a, b);
    const steps = resolveCascade(swapped, random);
    setBusy(true);
    setMoves((count) => count + 1);
    setBoard(swapped);
    setDrops(new Map());

    let delay = FALL_MS;
    let before = swapped;
    steps.forEach((step) => {
      const gained = collected([step], before, LEVEL.targetKind);
      before = step.board;
      later(() => setFlashing(new Set(step.matched)), delay);
      delay += MATCH_FLASH_MS;
      later(() => {
        setFlashing(new Set());
        setDrops(new Map(step.drops.map((drop: Drop) => [drop.id, drop.fromRowsAbove])));
        setBoard(step.board);
        if (gained > 0) {
          playSound('fragmentSparkle');
          setStars((count) => count + gained);
        }
      }, delay);
      delay += FALL_MS;
    });
    later(() => {
      setBusy(false);
      // No move left: shake the board up, like in every game of this kind.
      if (!hasValidMove(before)) {
        const fresh = createBoard(LEVEL.size, LEVEL.kinds, random);
        setDrops(new Map(fresh.cells.map((piece) => [piece.id, LEVEL.size])));
        setBoard(fresh);
      }
    }, delay);
  }

  function handlePointerDown(index: number, event: PointerEvent<HTMLButtonElement>) {
    pointerStart.current = { index, x: event.clientX, y: event.clientY };
  }

  function handlePointerUp(index: number, event: PointerEvent<HTMLButtonElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) {
      return;
    }
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) >= SWIPE_PX) {
      // A swipe swaps with the neighbour in that direction.
      const column = start.index % LEVEL.size;
      const target =
        Math.abs(dx) > Math.abs(dy)
          ? start.index + (dx > 0 ? (column < LEVEL.size - 1 ? 1 : 0) : column > 0 ? -1 : 0)
          : start.index + (dy > 0 ? LEVEL.size : -LEVEL.size);
      trySwap(start.index, target);
      return;
    }
    // A tap selects; a second tap on a neighbour swaps.
    if (selected === null || selected === index) {
      setSelected(selected === index ? null : index);
    } else if (areNeighbours(board, selected, index)) {
      trySwap(selected, index);
    } else {
      setSelected(index);
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          {MATCH3_PIECES[LEVEL.targetKind]} {Math.min(stars, LEVEL.target)} / {LEVEL.target}
        </span>
        <span>
          Züge: {moves} / {LEVEL.maxMoves}
        </span>
      </div>
      <div className="match3-board challenge-board" style={{ '--size': LEVEL.size } as CSSProperties}>
        {board.cells.map((piece, index) => {
          const row = Math.floor(index / LEVEL.size);
          const column = index % LEVEL.size;
          const fromRowsAbove = drops.get(piece.id);
          const style = {
            '--row': row,
            '--column': column,
            '--drop-rows': fromRowsAbove ?? 0,
          } as CSSProperties;
          return (
            <button
              key={piece.id}
              type="button"
              className={[
                'match3-piece',
                fromRowsAbove !== undefined ? 'match3-piece--dropping' : '',
                flashing.has(index) ? 'match3-piece--matched' : '',
                selected === index ? 'match3-piece--selected' : '',
              ].join(' ')}
              style={style}
              onPointerDown={(event) => handlePointerDown(index, event)}
              onPointerUp={(event) => handlePointerUp(index, event)}
              aria-label={`Feld ${row + 1}-${column + 1}`}
            >
              {MATCH3_PIECES[piece.kind]}
            </button>
          );
        })}
      </div>
    </div>
  );
}

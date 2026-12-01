import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './iceSlide.css';
import { ICE_SLIDE_MAP as MAP, ICE_SLIDE_MAX_MOVES as MAX_MOVES } from './iceSlideLevel.ts';
import { find, slide, type Direction } from './iceSlideLogic.ts';

const SIZE = MAP.length;
const SWIPE_PX = 24;
const ARROWS: [Direction, string, string][] = [
  ['up', '↑', 'Nach oben'],
  ['left', '←', 'Nach links'],
  ['down', '↓', 'Nach unten'],
  ['right', '→', 'Nach rechts'],
];

/** Push the sled over the ice to the hut. It only stops at rocks, edges or the hut. */
export function IceSlideChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [position, setPosition] = useState(() => find(MAP, 'S'));
  const [moves, setMoves] = useState(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const goal = find(MAP, 'G');
  const won = position.row === goal.row && position.column === goal.column;
  const lost = !won && moves >= MAX_MOVES;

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

  function push(direction: Direction) {
    if (won || lost) {
      return;
    }
    const stop = slide(MAP, position, direction);
    if (stop.row === position.row && stop.column === position.column) {
      // Pushing against a rock is no move.
      playSound('wrongKey');
      return;
    }
    playSound('tap');
    setPosition(stop);
    setMoves(moves + 1);
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) {
      return;
    }
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_PX) {
      return;
    }
    push(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Züge: {moves} / {MAX_MOVES}
        </span>
        <span>{won ? 'Angekommen!' : ''}</span>
      </div>
      <div
        className="ice-board challenge-board"
        style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${SIZE}, minmax(0, 1fr))` }}
        onPointerDown={(event) => {
          swipeStart.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={handlePointerUp}
      >
        {MAP.flatMap((line, row) =>
          [...line].map((cell, column) => {
            const isSled = position.row === row && position.column === column;
            return (
              <div key={`${row}-${column}`} className={`ice-cell ${cell === '#' ? 'ice-cell--rock' : ''}`}>
                {cell === '#' ? '🪨' : null}
                {cell === 'G' && !isSled ? '🏠' : null}
                {isSled ? '🛷' : null}
              </div>
            );
          }),
        )}
      </div>
      <div className="ice-pad">
        {ARROWS.map(([direction, arrow, label]) => (
          <Button key={direction} onClick={() => push(direction)} className={`ice-pad__${direction}`} aria-label={label}>
            {arrow}
          </Button>
        ))}
      </div>
    </div>
  );
}

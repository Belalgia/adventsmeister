import { useEffect, useState } from 'react';
import { createRandom, seedFromClock } from '../../../core/random.ts';
import { playSound } from '../../../services/sound/soundService.ts';
import { Button } from '../../../ui/Button.tsx';
import { Countdown } from '../../shared/Countdown.tsx';
import { useCountdown } from '../../shared/useCountdown.ts';
import { cellsOf, fits, grabCell, isPacked, normalize, placementAt as placeByGrab, rotate, type PackingLevel, type Placement, type Shape } from './packingLogic.ts';

interface PackingGameProps {
  level: PackingLevel;
  onSolved: () => void;
  onFailed: () => void;
}

/** A present in the tray; the dot marks the part that lands on the field you tap. */
function ShapePreview({ shape, color }: { shape: Shape; color: string }) {
  const rows = Math.max(...shape.map(([row]) => row)) + 1;
  const columns = Math.max(...shape.map(([, column]) => column)) + 1;
  const [grabRow, grabColumn] = grabCell(shape);
  return (
    <svg viewBox={`0 0 ${columns} ${rows}`} className="packing__preview" style={{ width: columns * 18, height: rows * 18 }} aria-hidden="true">
      {shape.map(([row, column]) => (
        <rect key={`${row}-${column}`} x={column + 0.05} y={row + 0.05} width="0.9" height="0.9" rx="0.15" fill={color} />
      ))}
      <circle cx={grabColumn + 0.5} cy={grabRow + 0.5} r="0.16" fill="#2A1810" />
    </svg>
  );
}

/** The presents arrive turned at random, so finding the right way round is part of the job. */
function shuffledTurns(level: PackingLevel): Shape[] {
  const random = createRandom(seedFromClock());
  return level.presents.map((present) => {
    let shape: Shape = normalize(present.shape);
    const turns = Math.floor(random() * 4);
    for (let turn = 0; turn < turns; turn += 1) {
      shape = rotate(shape);
    }
    return shape;
  });
}

/** Pick a present, turn it, tap the hold where its top left part should go. Tap a packed present to take it out. */
export function PackingGame({ level, onSolved, onFailed }: PackingGameProps) {
  const [shapes, setShapes] = useState<Shape[]>(() => shuffledTurns(level));
  const [placements, setPlacements] = useState<Placement[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const packed = isPacked(level, placements);
  const remainingMs = useCountdown(level.timeLimitMs, onFailed, !packed);

  useEffect(() => {
    if (packed) {
      const timer = window.setTimeout(onSolved, 700);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [packed, onSolved]);

  const placementAt = (row: number, column: number) =>
    placements.find((placement) => cellsOf(placement).some(([r, c]) => r === row && c === column));

  function tapCell(row: number, column: number) {
    const existing = placementAt(row, column);
    if (existing) {
      playSound('tap');
      setPlacements(placements.filter((placement) => placement !== existing));
      setSelected(existing.present);
      return;
    }
    const shape = selected === null ? undefined : shapes[selected];
    if (selected === null || !shape) {
      return;
    }
    const candidate = placeByGrab(selected, shape, row, column);
    if (!fits(level, placements, candidate)) {
      playSound('wrongKey');
      return;
    }
    playSound('tap');
    setPlacements([...placements, candidate]);
    setSelected(null);
  }

  function turnSelected() {
    if (selected === null) {
      return;
    }
    playSound('tap');
    setShapes(shapes.map((shape, index) => (index === selected ? rotate(shape) : shape)));
  }

  const waiting = level.presents.map((_, index) => index).filter((index) => !placements.some((placement) => placement.present === index));

  return (
    <div className="packing">
      <div className="challenge-status">
        <span>
          Verladen: {placements.length} / {level.presents.length}
        </span>
        <Countdown remainingMs={remainingMs} />
      </div>
      <div className="packing__hold" style={{ gridTemplateColumns: `repeat(${level.columns}, minmax(0, 1fr))` }}>
        {Array.from({ length: level.rows * level.columns }, (_, index) => {
          const row = Math.floor(index / level.columns);
          const column = index % level.columns;
          const placement = placementAt(row, column);
          const color = placement ? level.presents[placement.present]?.color : undefined;
          return (
            <button
              key={index}
              type="button"
              className="packing__cell"
              style={color ? { background: color } : undefined}
              onClick={() => tapCell(row, column)}
              aria-label={`Laderaum ${row + 1}-${column + 1}`}
            />
          );
        })}
      </div>
      <div className="packing__tray">
        {waiting.map((index) => {
          const present = level.presents[index];
          const shape = shapes[index];
          if (!present || !shape) {
            return null;
          }
          return (
            <button
              key={present.name}
              type="button"
              className={`packing__present ${selected === index ? 'packing__present--selected' : ''}`}
              onClick={() => setSelected(index)}
              aria-label={present.name}
            >
              <ShapePreview shape={shape} color={present.color} />
            </button>
          );
        })}
      </div>
      <div className="challenge-actions">
        <Button variant="secondary" onClick={turnSelected} disabled={selected === null}>
          Drehen ↻
        </Button>
        <Button variant="secondary" onClick={() => setPlacements(placements.slice(0, -1))} disabled={placements.length === 0 || packed}>
          Zurücknehmen
        </Button>
        <Button variant="secondary" onClick={() => setPlacements([])} disabled={placements.length === 0 || packed}>
          Alles ausräumen
        </Button>
      </div>
    </div>
  );
}

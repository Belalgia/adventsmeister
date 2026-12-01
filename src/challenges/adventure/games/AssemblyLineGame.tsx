import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createRandom, seedFromClock } from '../../../core/random.ts';
import { playSound } from '../../../services/sound/soundService.ts';
import { Button } from '../../../ui/Button.tsx';
import { planToys, travelMs, type AssemblyLineLevel } from './assemblyLineLogic.ts';

interface AssemblyLineGameProps {
  level: AssemblyLineLevel;
  onSolved: () => void;
  onFailed: () => void;
}

/** Tap the right box before the toy falls off the end of the belt. */
export function AssemblyLineGame({ level, onSolved, onFailed }: AssemblyLineGameProps) {
  const order = useMemo(() => planToys(level, createRandom(seedFromClock())), [level]);
  const [started, setStarted] = useState(false);
  const [position, setPosition] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [flash, setFlash] = useState<'right' | 'wrong' | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const done = position >= order.length;
  const lost = mistakes > level.maxMistakes;

  useEffect(() => {
    if (done && !lost) {
      onSolved();
    } else if (lost) {
      onFailed();
    }
  }, [done, lost, onSolved, onFailed]);

  // A toy that reaches the end of the belt untouched counts as a mistake.
  useEffect(() => {
    if (!started || done || lost) {
      return undefined;
    }
    timer.current = window.setTimeout(() => {
      playSound('wrongKey');
      setMistakes((count) => count + 1);
      setFlash('wrong');
      setPosition((current) => current + 1);
    }, travelMs(level, position));
    return () => window.clearTimeout(timer.current);
  }, [started, position, done, lost, level]);

  function drop(box: number) {
    if (!started || done || lost) {
      return;
    }
    const toy = level.toys[order[position] ?? 0];
    window.clearTimeout(timer.current);
    if (toy?.box === box) {
      playSound('tap');
      setFlash('right');
    } else {
      playSound('wrongKey');
      setFlash('wrong');
      setMistakes(mistakes + 1);
    }
    setPosition(position + 1);
  }

  const toy = level.toys[order[position] ?? 0];

  return (
    <div className="assembly">
      <div className="challenge-status">
        <span>
          Spielzeug {Math.min(position + 1, order.length)} / {order.length}
        </span>
        <span>
          Fehler {mistakes} / {level.maxMistakes}
        </span>
      </div>
      <div className="assembly__plan" aria-label="Bauplan">
        {level.boxes.map((box, boxIndex) => (
          <div key={box} className="assembly__plan-row">
            <span className="assembly__plan-box">{box}</span>
            <span>{level.toys.filter((candidate) => candidate.box === boxIndex).map((candidate) => candidate.icon).join(' ')}</span>
          </div>
        ))}
      </div>
      <div className={`assembly__belt ${flash ? `assembly__belt--${flash}` : ''}`}>
        {started && !done && toy ? (
          <span
            key={position}
            className="assembly__toy"
            style={{ '--travel': `${travelMs(level, position)}ms` } as CSSProperties}
            aria-label={toy.name}
          >
            {toy.icon}
          </span>
        ) : null}
      </div>
      {started ? (
        <div className="assembly__boxes">
          {level.boxes.map((box, boxIndex) => (
            <button key={box} type="button" className={`assembly__box assembly__box--${boxIndex}`} onClick={() => drop(boxIndex)}>
              🎁 {box}
            </button>
          ))}
        </div>
      ) : (
        <div className="challenge-actions">
          <Button onClick={() => setStarted(true)}>Band starten</Button>
        </div>
      )}
    </div>
  );
}

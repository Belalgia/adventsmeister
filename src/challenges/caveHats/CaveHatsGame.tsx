import { useState } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './caveHats.css';
import { createHats, insertAt, isSafeGap, type Hat } from './caveHatsLogic.ts';

function HatFigure({ hat, hidden = false }: { hat: Hat; hidden?: boolean }) {
  return (
    <span className={`cave-figure ${hidden ? 'cave-figure--hidden' : ''}`}>
      <span className={`cave-hat cave-hat--${hidden ? 'unknown' : hat}`}>{hidden ? '?' : ''}</span>
      <span className="cave-head" />
      <span className="cave-body" />
    </span>
  );
}

interface CaveHatsGameProps {
  elves: number;
  minPerColor: number;
  onSolved: () => void;
  onFailed: () => void;
}

/** Elves leave the dark cave one by one; place each so the caps end up grouped by colour. */
export function CaveHatsGame({ elves, minPerColor, onSolved, onFailed }: CaveHatsGameProps) {
  const [hats] = useState(() => createHats(elves, minPerColor, createRandom(seedFromClock())));
  const [line, setLine] = useState<Hat[]>([]);
  const [finished, setFinished] = useState(false);
  const placed = line.length;
  const newcomer = hats[placed];

  function handleGap(gap: number) {
    if (finished || newcomer === undefined) {
      return;
    }
    if (!isSafeGap(line, gap)) {
      setLine(insertAt(line, gap, newcomer));
      setFinished(true);
      onFailed();
      return;
    }
    playSound('tap');
    const next = insertAt(line, gap, newcomer);
    setLine(next);
    if (next.length === elves) {
      setFinished(true);
      onSolved();
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          In der Reihe: {placed} / {elves}
        </span>
      </div>
      <div className="cave-entrance">
        <span className="cave-entrance__label">Aus der Höhle kommt ein Wichtel:</span>
        {newcomer !== undefined && !finished ? <HatFigure hat={newcomer} hidden /> : <span className="cave-empty">–</span>}
      </div>
      <p className="challenge-message">Tippe die Lücke an, in die er sich stellt.</p>
      <div className="cave-line" aria-label="Reihe der Wichtel">
        {Array.from({ length: line.length + 1 }, (_, gap) => (
          <div key={`gap-${gap}`} className="cave-slot">
            <button
              type="button"
              className="cave-gap"
              onClick={() => handleGap(gap)}
              disabled={finished}
              aria-label={`Lücke ${gap + 1}`}
            />
            {line[gap] ? <HatFigure hat={line[gap]} /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

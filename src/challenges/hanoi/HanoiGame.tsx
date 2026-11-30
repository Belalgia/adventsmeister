import { useState } from 'react';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './hanoi.css';
import { canMoveDisc, createTowers, isHanoiSolved, moveDisc } from './hanoiLogic.ts';

const COLORS = ['#e2b04a', '#a8262b', '#1e5a43', '#efe3c8', '#2b3f6b', '#8dbf5a'];
const TOWER_NAMES = ['links', 'Mitte', 'rechts'];

interface HanoiGameProps {
  discs: number;
  maxMoves: number;
  onSolved: () => void;
  onFailed: () => void;
}

/** Towers of Hanoi with presents: move the stack to the right, never a big one on a small one. */
export function HanoiGame({ discs, maxMoves, onSolved, onFailed }: HanoiGameProps) {
  const [towers, setTowers] = useState(() => createTowers(discs));
  const [selected, setSelected] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [message, setMessage] = useState('Tippe einen Stapel an, dann das Ziel.');
  const [finished, setFinished] = useState(false);

  function handleTower(index: number) {
    if (finished) {
      return;
    }
    if (selected === null) {
      if ((towers[index]?.length ?? 0) > 0) {
        setSelected(index);
        setMessage('Wohin damit?');
      }
      return;
    }
    if (selected === index) {
      setSelected(null);
      setMessage('Tippe einen Stapel an, dann das Ziel.');
      return;
    }
    if (!canMoveDisc(towers, selected, index)) {
      setMessage('Ein großes Geschenk darf nicht auf ein kleineres.');
      setSelected(null);
      return;
    }
    playSound('tap');
    const next = moveDisc(towers, selected, index);
    const nextMoves = moves + 1;
    setTowers(next);
    setMoves(nextMoves);
    setSelected(null);
    setMessage('');
    if (isHanoiSolved(next, discs)) {
      setFinished(true);
      onSolved();
    } else if (nextMoves >= maxMoves) {
      setFinished(true);
      onFailed();
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Züge: {moves} / {maxMoves}
        </span>
        <span>Ziel: alles nach rechts</span>
      </div>
      <div className="hanoi-board challenge-board">
        {towers.map((tower, towerIndex) => (
          <button
            key={towerIndex}
            type="button"
            className={`hanoi-tower ${selected === towerIndex ? 'hanoi-tower--selected' : ''}`}
            onClick={() => handleTower(towerIndex)}
            aria-label={`Stapel ${TOWER_NAMES[towerIndex]}, ${tower.length} Geschenke`}
          >
            <span className="hanoi-pole" aria-hidden="true" />
            <span className="hanoi-stack">
              {tower.map((disc) => (
                <span
                  key={disc}
                  className="hanoi-disc"
                  style={{ width: `${30 + (disc * 64) / discs}%`, background: COLORS[(disc - 1) % COLORS.length] }}
                />
              ))}
            </span>
          </button>
        ))}
      </div>
      <p className="challenge-message">{message}</p>
    </div>
  );
}

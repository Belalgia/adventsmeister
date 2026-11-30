import { useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './bridge.css';
import { BRIDGE_LIMIT, BRIDGE_TIMES } from './bridgeLevel.ts';
import { canCross, createBridge, cross, everyoneAcross, type Side } from './bridgeLogic.ts';

export function BridgeChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [state, setState] = useState(() => createBridge(BRIDGE_TIMES.length));
  const [selected, setSelected] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  function toggleWalker(walker: number) {
    if (finished || state.sides[walker] !== state.lantern) {
      return;
    }
    playSound('tap');
    setSelected((current) => {
      if (current.includes(walker)) {
        return current.filter((index) => index !== walker);
      }
      return current.length >= 2 ? current : [...current, walker];
    });
  }

  function go() {
    if (finished || !canCross(state, selected)) {
      return;
    }
    playSound('doorCreak');
    const next = cross(state, selected, BRIDGE_TIMES);
    setState(next);
    setSelected([]);
    if (next.elapsed > BRIDGE_LIMIT) {
      setFinished(true);
      onFailed();
    } else if (everyoneAcross(next)) {
      setFinished(true);
      onSolved();
    }
  }

  function bank(side: Side) {
    return (
      <div className={`bridge-bank ${state.lantern === side ? 'bridge-bank--lantern' : ''}`}>
        <span className="bridge-bank__title">{side === 'start' ? 'Hier' : 'Drüben'}</span>
        {state.lantern === side ? (
          <span className="bridge-lantern" aria-label="Laterne">
            🏮
          </span>
        ) : null}
        <div className="bridge-walkers">
          {BRIDGE_TIMES.map((time, walker) =>
            state.sides[walker] === side ? (
              <button
                key={walker}
                type="button"
                className={`bridge-walker ${selected.includes(walker) ? 'bridge-walker--selected' : ''}`}
                onClick={() => toggleWalker(walker)}
                disabled={finished || state.lantern !== side}
                aria-pressed={selected.includes(walker)}
              >
                <span aria-hidden="true">🧝</span>
                <span className="bridge-walker__time">{time} min</span>
              </button>
            ) : null,
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Zeit: {state.elapsed} / {BRIDGE_LIMIT} min
        </span>
        <span>Höchstens 2 auf einmal</span>
      </div>
      <div className="bridge-scene">
        {bank('start')}
        <div className="bridge-span" aria-hidden="true" />
        {bank('goal')}
      </div>
      <div className="challenge-actions">
        <Button onClick={go} disabled={finished || !canCross(state, selected)} fullWidth>
          {selected.length === 0
            ? 'Wichtel auswählen'
            : `Über die Brücke (${Math.max(...selected.map((walker) => BRIDGE_TIMES[walker] ?? 0))} min)`}
        </Button>
      </div>
    </div>
  );
}

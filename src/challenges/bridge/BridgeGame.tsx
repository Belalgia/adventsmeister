import { useState } from 'react';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import '../shared/challenge.css';
import './bridge.css';
import { canCross, createBridge, cross, everyoneAcross, type Side } from './bridgeLogic.ts';

interface BridgeGameProps {
  /** Crossing time of each elf in minutes. */
  times: readonly number[];
  /** Bridge minutes allowed in total. */
  limit: number;
  /** Real time for the attempt. */
  timeLimitMs: number;
  onSolved: () => void;
  onFailed: () => void;
}

/** Bridge and lantern at night, with a limit in bridge minutes and a real-time clock. */
export function BridgeGame({ times, limit, timeLimitMs, onSolved, onFailed }: BridgeGameProps) {
  const [state, setState] = useState(() => createBridge(times.length));
  const [selected, setSelected] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const remainingMs = useCountdown(
    timeLimitMs,
    () => {
      setFinished(true);
      onFailed();
    },
    !finished,
  );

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
    const next = cross(state, selected, times);
    setState(next);
    setSelected([]);
    if (next.elapsed > limit) {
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
          {times.map((time, walker) =>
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
          Brücke: {state.elapsed} / {limit} min
        </span>
        <Countdown remainingMs={remainingMs} />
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
            : `Über die Brücke (${Math.max(...selected.map((walker) => times[walker] ?? 0))} min)`}
        </Button>
      </div>
    </div>
  );
}

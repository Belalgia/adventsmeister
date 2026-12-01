import { useEffect, useState } from 'react';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './circuit.css';
import type { CircuitLevel } from './circuitLevel.ts';
import { describe, evaluate } from './circuitLogic.ts';

const SOLVED_DELAY_MS = 900;

interface CircuitGameProps {
  level: CircuitLevel;
  /** Optional time limit (the adventure's version is played against the clock). */
  timeLimitMs?: number;
  onSolved: () => void;
  onFailed: () => void;
}

/**
 * Switches can be flipped freely, but the lamps stay dark until the power is switched on,
 * and that is only possible a few times. Trying blindly does not work; the formulas have to be read.
 */
export function CircuitGame({ level, timeLimitMs, onSolved, onFailed }: CircuitGameProps) {
  const [switches, setSwitches] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(level.switches.map((name) => [name, false])),
  );
  const [triesUsed, setTriesUsed] = useState(0);
  /** Lamp states of the last power test; null while the power is off. */
  const [powered, setPowered] = useState<boolean[] | null>(null);
  const solved = powered !== null && powered.every(Boolean);
  const outOfTries = !solved && triesUsed >= level.maxTries;
  const remainingMs = useCountdown(timeLimitMs ?? 0, onFailed, timeLimitMs !== undefined && !solved && !outOfTries);

  useEffect(() => {
    if (solved) {
      const timer = window.setTimeout(onSolved, SOLVED_DELAY_MS);
      return () => window.clearTimeout(timer);
    }
    if (outOfTries) {
      const timer = window.setTimeout(onFailed, SOLVED_DELAY_MS);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [solved, outOfTries, onSolved, onFailed]);

  function toggle(name: string) {
    if (solved || outOfTries) {
      return;
    }
    playSound('tap');
    setPowered(null);
    setSwitches((current) => ({ ...current, [name]: !current[name] }));
  }

  function switchOnPower() {
    if (solved || outOfTries) {
      return;
    }
    const lamps = level.lamps.map((lamp) => evaluate(lamp.expression, switches));
    playSound(lamps.every(Boolean) ? 'unlock' : 'wrongKey');
    setPowered(lamps);
    setTriesUsed((count) => count + 1);
  }

  const triesLeft = level.maxTries - triesUsed;

  return (
    <div className="challenge">
      {timeLimitMs !== undefined ? (
        <div className="challenge-status">
          <span>Schaltkasten</span>
          <Countdown remainingMs={remainingMs} />
        </div>
      ) : null}
      <ul className="circuit-lamps">
        {level.lamps.map((lamp, index) => {
          const on = powered?.[index] ?? false;
          return (
            <li key={lamp.label} className={`circuit-lamp ${on ? 'circuit-lamp--on' : ''}`}>
              <span className="circuit-lamp__icon" aria-hidden="true">
                {lamp.icon}
              </span>
              <span className="circuit-lamp__text">
                <strong>{lamp.label}</strong> leuchtet bei
                <span className="circuit-lamp__formula">{describe(lamp.expression)}</span>
              </span>
              <span className="circuit-lamp__state">{powered === null ? '–' : on ? 'an' : 'aus'}</span>
            </li>
          );
        })}
      </ul>
      <div className="circuit-switches">
        {level.switches.map((name) => (
          <button
            key={name}
            type="button"
            className={`circuit-switch ${switches[name] ? 'circuit-switch--on' : ''}`}
            onClick={() => toggle(name)}
            aria-pressed={switches[name]}
            aria-label={`Schalter ${name}`}
          >
            <span className="circuit-switch__name serif">{name}</span>
            <span className="circuit-switch__knob" />
            <span className="circuit-switch__state">{switches[name] ? 'AN' : 'AUS'}</span>
          </button>
        ))}
      </div>
      <div className="challenge-actions">
        <Button onClick={switchOnPower} disabled={solved || outOfTries || powered !== null}>
          Strom einschalten ({triesLeft} übrig)
        </Button>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './circuit.css';
import { CIRCUIT_LAMPS, CIRCUIT_SWITCHES } from './circuitLevel.ts';
import { describe, evaluate } from './circuitLogic.ts';

const LAMP_ICONS: Record<string, string> = { Stern: '⭐', Kerze: '🕯️', Baum: '🎄' };

export function CircuitChallenge({ onSolved }: ChallengeProps) {
  const [switches, setSwitches] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CIRCUIT_SWITCHES.map((name) => [name, false])),
  );
  const lit = CIRCUIT_LAMPS.map((lamp) => evaluate(lamp.expression, switches));
  const allLit = lit.every(Boolean);

  useEffect(() => {
    if (allLit) {
      const timer = window.setTimeout(onSolved, 700);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [allLit, onSolved]);

  function toggle(name: string) {
    if (allLit) {
      return;
    }
    playSound('tap');
    setSwitches((current) => ({ ...current, [name]: !current[name] }));
  }

  return (
    <div className="challenge">
      <ul className="circuit-lamps">
        {CIRCUIT_LAMPS.map((lamp, index) => (
          <li key={lamp.label} className={`circuit-lamp ${lit[index] ? 'circuit-lamp--on' : ''}`}>
            <span className="circuit-lamp__icon" aria-hidden="true">
              {LAMP_ICONS[lamp.label]}
            </span>
            <span className="circuit-lamp__text">
              <strong>{lamp.label}</strong> leuchtet bei
              <span className="circuit-lamp__formula">{describe(lamp.expression)}</span>
            </span>
            <span className="circuit-lamp__state">{lit[index] ? 'an' : 'aus'}</span>
          </li>
        ))}
      </ul>
      <div className="circuit-switches">
        {CIRCUIT_SWITCHES.map((name) => (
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
    </div>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import { playBell } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './simon.css';
import { createSequence, evaluateInput, roundLength, totalRounds, type SimonConfig } from './simonLogic.ts';

const BELLS = [
  { label: 'Rote Glocke', color: 'var(--color-red)', frequency: 523.25 },
  { label: 'Grüne Glocke', color: 'var(--color-pine)', frequency: 659.25 },
  { label: 'Goldene Glocke', color: 'var(--color-gold)', frequency: 783.99 },
  { label: 'Creme Glocke', color: 'var(--color-cream)', frequency: 1046.5 },
];
const STEP_MS = 650;
const LIGHT_MS = 420;

type Phase = 'ready' | 'showing' | 'input' | 'done';

interface SimonGameProps {
  config: SimonConfig;
  onSolved: () => void;
  onFailed: () => void;
}

/** The bells ring in a sequence; tap them back. Every round adds one bell. */
export function SimonGame({ config, onSolved, onFailed }: SimonGameProps) {
  const [sequence] = useState(() => createSequence(config, createRandom(seedFromClock())));
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<Phase>('ready');
  const [inputs, setInputs] = useState<number[]>([]);
  const [lit, setLit] = useState<number | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const light = useCallback((button: number) => {
    setLit(button);
    playBell(BELLS[button]?.frequency ?? 523.25);
    timers.current.push(window.setTimeout(() => setLit(null), LIGHT_MS));
  }, []);

  const showRound = useCallback(
    (roundToShow: number) => {
      clearTimers();
      setPhase('showing');
      setInputs([]);
      const length = roundLength(config, roundToShow);
      for (let step = 0; step < length; step += 1) {
        const button = sequence[step] ?? 0;
        timers.current.push(window.setTimeout(() => light(button), 500 + step * STEP_MS));
      }
      timers.current.push(window.setTimeout(() => setPhase('input'), 500 + length * STEP_MS));
    },
    [clearTimers, config, light, sequence],
  );

  function handlePress(button: number) {
    if (phase !== 'input') {
      return;
    }
    light(button);
    const nextInputs = [...inputs, button];
    setInputs(nextInputs);
    const result = evaluateInput(sequence, config, round, nextInputs);
    if (result === 'mistake') {
      setPhase('done');
      onFailed();
    } else if (result === 'gameComplete') {
      setPhase('done');
      onSolved();
    } else if (result === 'roundComplete') {
      const nextRound = round + 1;
      setRound(nextRound);
      timers.current.push(window.setTimeout(() => showRound(nextRound), 700));
    }
  }

  const statusText =
    phase === 'showing' ? 'Gut zuhören und zusehen …' : phase === 'input' ? 'Jetzt du!' : '';

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Runde {Math.min(round + 1, totalRounds(config))} / {totalRounds(config)}
        </span>
        <span>{statusText}</span>
      </div>
      <div className="simon-grid challenge-board">
        {BELLS.map((bell, index) => (
          <button
            key={bell.label}
            type="button"
            aria-label={bell.label}
            className={`simon-bell ${lit === index ? 'simon-bell--lit' : ''}`}
            style={{ background: bell.color }}
            onClick={() => handlePress(index)}
            disabled={phase !== 'input'}
          >
            <span aria-hidden="true">🔔</span>
          </button>
        ))}
      </div>
      {phase === 'ready' ? (
        <div className="challenge-actions">
          <Button onClick={() => showRound(0)}>Start</Button>
        </div>
      ) : null}
    </div>
  );
}

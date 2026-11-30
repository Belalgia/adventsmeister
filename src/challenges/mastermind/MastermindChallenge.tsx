import { useState } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './mastermind.css';
import { createSecret, isSolved, scoreGuess, type PegFeedback } from './mastermindLogic.ts';

const COLORS = [
  { name: 'Rot', value: '#c0392b' },
  { name: 'Grün', value: '#2e8b57' },
  { name: 'Gold', value: '#e2b04a' },
  { name: 'Blau', value: '#4a7fd4' },
  { name: 'Weiß', value: '#f3f0e6' },
];
const LENGTH = 4;
const MAX_ATTEMPTS = 10;

interface Attempt {
  guess: number[];
  feedback: PegFeedback;
}

export function MastermindChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [secret] = useState(() => createSecret(COLORS.length, LENGTH, createRandom(seedFromClock())));
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [current, setCurrent] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  function addColor(color: number) {
    if (finished || current.length >= LENGTH) {
      return;
    }
    playSound('tap');
    setCurrent([...current, color]);
  }

  function submit() {
    if (current.length !== LENGTH || finished) {
      return;
    }
    const feedback = scoreGuess(secret, current);
    const nextAttempts = [...attempts, { guess: current, feedback }];
    setAttempts(nextAttempts);
    setCurrent([]);
    if (isSolved(feedback, LENGTH)) {
      setFinished(true);
      onSolved();
    } else if (nextAttempts.length >= MAX_ATTEMPTS) {
      setFinished(true);
      onFailed();
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Versuche übrig: {MAX_ATTEMPTS - attempts.length}</span>
        <span>● richtig platziert · ○ falsche Stelle</span>
      </div>
      <ol className="mm-board" aria-label="Bisherige Versuche">
        {attempts.map((attempt, attemptIndex) => (
          <li key={attemptIndex} className="mm-row">
            <span className="mm-balls">
              {attempt.guess.map((color, index) => (
                <span key={index} className="mm-ball" style={{ background: COLORS[color]?.value }} />
              ))}
            </span>
            <span className="mm-feedback" aria-label={`${attempt.feedback.exact} richtig, ${attempt.feedback.colorOnly} falsche Stelle`}>
              {'●'.repeat(attempt.feedback.exact)}
              {'○'.repeat(attempt.feedback.colorOnly)}
            </span>
          </li>
        ))}
        {!finished ? (
          <li className="mm-row mm-row--current">
            <span className="mm-balls">
              {Array.from({ length: LENGTH }, (_, index) => {
                const color = current[index];
                return (
                  <span
                    key={index}
                    className="mm-ball mm-ball--slot"
                    style={color === undefined ? undefined : { background: COLORS[color]?.value }}
                  />
                );
              })}
            </span>
          </li>
        ) : null}
      </ol>
      <div className="mm-palette">
        {COLORS.map((color, index) => (
          <button
            key={color.name}
            type="button"
            className="mm-ball mm-ball--button"
            style={{ background: color.value }}
            aria-label={color.name}
            onClick={() => addColor(index)}
            disabled={finished}
          />
        ))}
      </div>
      <div className="challenge-actions">
        <Button variant="secondary" onClick={() => setCurrent(current.slice(0, -1))} disabled={current.length === 0 || finished}>
          Zurück
        </Button>
        <Button onClick={submit} disabled={current.length !== LENGTH || finished}>
          Prüfen
        </Button>
      </div>
    </div>
  );
}

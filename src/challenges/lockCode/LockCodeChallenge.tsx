import { useState, type FormEvent } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './lockCode.css';
import { LOCK_CODE_ATTEMPTS, LOCK_CODE_HINTS, LOCK_CODE_LENGTH } from './lockCodeLevel.ts';
import { describeHint, satisfiesHints } from './lockCodeLogic.ts';

export function LockCodeChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [input, setInput] = useState('');
  const [attemptsLeft, setAttemptsLeft] = useState(LOCK_CODE_ATTEMPTS);
  const [message, setMessage] = useState('');
  const [finished, setFinished] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (finished) {
      return;
    }
    if (!new RegExp(`^\\d{${LOCK_CODE_LENGTH}}$`).test(input)) {
      setMessage(`Der Code hat ${LOCK_CODE_LENGTH} Ziffern.`);
      return;
    }
    if (satisfiesHints(input, LOCK_CODE_HINTS)) {
      setFinished(true);
      onSolved();
      return;
    }
    playSound('wrongKey');
    const left = attemptsLeft - 1;
    setAttemptsLeft(left);
    setInput('');
    if (left === 0) {
      setFinished(true);
      onFailed();
    } else {
      setMessage(`Das Schloss bleibt zu. Noch ${left} ${left === 1 ? 'Versuch' : 'Versuche'}.`);
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Versuche: {attemptsLeft}</span>
        <span>{LOCK_CODE_LENGTH}-stelliger Code</span>
      </div>
      <ul className="lockcode-hints">
        {LOCK_CODE_HINTS.map((hint) => (
          <li key={hint.code} className="lockcode-hint">
            <span className="lockcode-hint__code serif">{hint.code.split('').join(' ')}</span>
            <span className="lockcode-hint__text">{describeHint(hint)}</span>
          </li>
        ))}
      </ul>
      <form className="lockcode-form" onSubmit={handleSubmit}>
        <label htmlFor="lockcode-input" className="visually-hidden">
          Code
        </label>
        <input
          id="lockcode-input"
          className="challenge-input"
          inputMode="numeric"
          autoComplete="off"
          maxLength={LOCK_CODE_LENGTH}
          value={input}
          onChange={(event) => setInput(event.target.value.replace(/\D/g, ''))}
          placeholder="_ _ _"
          disabled={finished}
        />
        <Button type="submit" disabled={finished} fullWidth>
          Schloss öffnen
        </Button>
      </form>
      <p className="challenge-message challenge-message--error" role="alert">
        {message}
      </p>
    </div>
  );
}

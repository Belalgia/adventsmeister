import { useState, type FormEvent } from 'react';
import { createRandom, randomInt, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './higherLower.css';
import {
  createHigherLower,
  feedbackFor,
  guessesLeft,
  isValidGuess,
  remainingRange,
} from './higherLowerLogic.ts';

const MIN = 1;
const MAX = 100;
const MAX_GUESSES = 7;

const FEEDBACK_TEXT = {
  higher: 'Höher!',
  lower: 'Tiefer!',
  correct: 'Getroffen!',
} as const;

export function HigherLowerChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [state, setState] = useState(() =>
    createHigherLower(randomInt(createRandom(seedFromClock()), MIN, MAX), MIN, MAX, MAX_GUESSES),
  );
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [finished, setFinished] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (finished) {
      return;
    }
    const guess = Number(input);
    if (!isValidGuess(state, guess)) {
      setError(`Bitte eine ganze Zahl von ${MIN} bis ${MAX}.`);
      return;
    }
    setError('');
    setInput('');
    playSound('tap');
    const next = { ...state, guesses: [...state.guesses, guess] };
    setState(next);
    if (feedbackFor(next, guess) === 'correct') {
      setFinished(true);
      onSolved();
    } else if (guessesLeft(next) === 0) {
      setFinished(true);
      onFailed();
    }
  }

  const range = remainingRange(state);

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Versuche übrig: {guessesLeft(state)}</span>
        <span>
          Möglich: {range.low} bis {range.high}
        </span>
      </div>
      <ol className="hl-history" aria-label="Bisherige Tipps">
        {state.guesses.map((guess, index) => (
          <li key={index} className="hl-history__item">
            <span className="serif">{guess}</span>
            <span>{FEEDBACK_TEXT[feedbackFor(state, guess)]}</span>
          </li>
        ))}
      </ol>
      <form className="hl-form" onSubmit={handleSubmit}>
        <label htmlFor="hl-input" className="visually-hidden">
          Dein Tipp
        </label>
        <input
          id="hl-input"
          className="challenge-input"
          inputMode="numeric"
          autoComplete="off"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="1 bis 100"
          disabled={finished}
        />
        <Button type="submit" disabled={finished} fullWidth>
          Tippen
        </Button>
      </form>
      <p className="challenge-message challenge-message--error" role="alert">
        {error}
      </p>
    </div>
  );
}

import { useState, type CSSProperties } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './wordGuess.css';
import { isWordValid, keyboardHints, scoreWord } from './wordGuessLogic.ts';

/** Door 11: 7 letters, 6 guesses. */
const TARGET = 'LAMETTA';
const LENGTH = TARGET.length;
const MAX_GUESSES = 6;
const KEY_ROWS = ['QWERTZUIOP', 'ASDFGHJKL', 'YXCVBNM'];

export function WordGuessChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [current, setCurrent] = useState('');
  const [message, setMessage] = useState('');
  const [finished, setFinished] = useState(false);
  const hints = keyboardHints(TARGET, guesses);

  function typeLetter(letter: string) {
    if (finished || current.length >= LENGTH) {
      return;
    }
    playSound('tap');
    setCurrent(current + letter);
    setMessage('');
  }

  function submit() {
    if (finished) {
      return;
    }
    if (!isWordValid(current, LENGTH)) {
      setMessage(`Das Wort braucht ${LENGTH} Buchstaben.`);
      return;
    }
    const next = [...guesses, current];
    setGuesses(next);
    setCurrent('');
    if (current === TARGET) {
      setFinished(true);
      onSolved();
    } else if (next.length >= MAX_GUESSES) {
      setFinished(true);
      onFailed();
    }
  }

  const rows = Array.from({ length: MAX_GUESSES }, (_, rowIndex) => {
    const submitted = guesses[rowIndex];
    if (submitted !== undefined) {
      const results = scoreWord(TARGET, submitted);
      return submitted.split('').map((letter, index) => ({ letter, state: results[index] ?? 'absent' }));
    }
    const text = rowIndex === guesses.length ? current : '';
    return Array.from({ length: LENGTH }, (_, index) => ({ letter: text[index] ?? '', state: 'empty' as const }));
  });

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Versuche übrig: {MAX_GUESSES - guesses.length}</span>
        <span>Gesucht: ein Weihnachtswort</span>
      </div>
      <div className="wg-board" aria-label="Rateraster" style={{ '--word-length': LENGTH } as CSSProperties}>
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="wg-row">
            {row.map((cell, index) => (
              <span key={index} className={`wg-cell wg-cell--${cell.state}`}>
                {cell.letter}
              </span>
            ))}
          </div>
        ))}
      </div>
      <p className="challenge-message challenge-message--error" role="alert">
        {message}
      </p>
      <div className="wg-keyboard">
        {KEY_ROWS.map((keyRow, rowIndex) => (
          <div key={keyRow} className="wg-key-row">
            {rowIndex === 2 ? (
              <button type="button" className="wg-key wg-key--wide" onClick={submit} disabled={finished}>
                OK
              </button>
            ) : null}
            {keyRow.split('').map((letter) => (
              <button
                key={letter}
                type="button"
                className={`wg-key wg-key--${hints.get(letter) ?? 'unknown'}`}
                onClick={() => typeLetter(letter)}
                disabled={finished}
              >
                {letter}
              </button>
            ))}
            {rowIndex === 2 ? (
              <button
                type="button"
                className="wg-key wg-key--wide"
                aria-label="Löschen"
                onClick={() => setCurrent(current.slice(0, -1))}
                disabled={finished}
              >
                ⌫
              </button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

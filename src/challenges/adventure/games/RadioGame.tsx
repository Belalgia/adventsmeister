import { useEffect, useState, type FormEvent } from 'react';
import { playSound } from '../../../services/sound/soundService.ts';
import { Button } from '../../../ui/Button.tsx';
import { decrypt, keyLetters, sameMessage } from './radioLogic.ts';

interface RadioGameProps {
  ciphertext: string;
  keyword: string;
  maxTries: number;
  onSolved: () => void;
  onFailed: () => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** Decode the radio message letter by letter with the keyword, then type what it says. */
export function RadioGame({ ciphertext, keyword, maxTries, onSolved, onFailed }: RadioGameProps) {
  const [answer, setAnswer] = useState('');
  const [tries, setTries] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [won, setWon] = useState(false);
  const keys = keyLetters(ciphertext, keyword);

  useEffect(() => {
    if (won) {
      const timer = window.setTimeout(onSolved, 800);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [won, onSolved]);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (won || answer.trim() === '') {
      return;
    }
    if (sameMessage(answer, decrypt(ciphertext, keyword))) {
      playSound('fragmentSparkle');
      setWon(true);
      return;
    }
    const used = tries + 1;
    setTries(used);
    setWrong(true);
    playSound('wrongKey');
    if (used >= maxTries) {
      onFailed();
    }
  }

  return (
    <div className="radio">
      <div className="challenge-status">
        <span>📻 Funkspruch</span>
        <span>
          Versuche {tries} / {maxTries}
        </span>
      </div>
      <div className="radio__grid" aria-label="Funkspruch mit Schlüsselwort">
        {[...ciphertext].map((character, index) => (
          <div key={index} className={`radio__column ${character === ' ' ? 'radio__column--space' : ''}`}>
            <span className="radio__cipher">{character}</span>
            <span className="radio__key">{keys[index] ?? ''}</span>
          </div>
        ))}
      </div>
      <div className="radio__alphabet" aria-label="Alphabet mit Zahlen">
        {[...ALPHABET].map((letter, index) => (
          <span key={letter}>
            <strong>{letter}</strong>
            {index}
          </span>
        ))}
      </div>
      <form className="radio__form" onSubmit={submit}>
        <input
          className={`challenge-input ${wrong ? 'challenge-input--wrong' : ''}`}
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value);
            setWrong(false);
          }}
          autoCapitalize="characters"
          autoComplete="off"
          placeholder="Was steht da?"
          aria-label="Entschlüsselte Nachricht"
        />
        <Button type="submit" disabled={won}>
          Antworten
        </Button>
      </form>
    </div>
  );
}

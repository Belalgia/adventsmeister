import { useEffect, useState } from 'react';
import { caesarShift } from '../../core/cipher/caesar.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './caesarWheel.css';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SOLVED_DELAY_MS = 900;

interface CaesarWheelGameProps {
  ciphertext: string;
  plaintext: string;
  maxTurns: number;
  onSolved: () => void;
  onFailed: () => void;
}

/** Turn the wheel until the secret message becomes readable, with a limited number of turns. */
export function CaesarWheelGame({ ciphertext, plaintext, maxTurns, onSolved, onFailed }: CaesarWheelGameProps) {
  const [shift, setShift] = useState(0);
  const [turns, setTurns] = useState(0);
  const decoded = caesarShift(ciphertext, -shift);
  const solved = decoded === plaintext;
  const outOfTurns = !solved && turns >= maxTurns;

  useEffect(() => {
    if (solved) {
      const timer = window.setTimeout(onSolved, SOLVED_DELAY_MS);
      return () => window.clearTimeout(timer);
    }
    if (outOfTurns) {
      onFailed();
    }
    return undefined;
  }, [solved, outOfTurns, onSolved, onFailed]);

  function rotate(delta: number) {
    if (solved || outOfTurns) {
      return;
    }
    playSound('tap');
    setShift((current) => (current + delta + 26) % 26);
    setTurns((count) => count + 1);
  }

  const locked = solved || outOfTurns;

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Drehungen: {turns} / {maxTurns}
        </span>
      </div>
      <div className="caesar-message">
        <span className="caesar-message__label">Geheime Botschaft</span>
        <span className="caesar-message__text serif">{ciphertext}</span>
      </div>
      <div className="caesar-wheel" aria-label={`Verschiebung ${shift}`}>
        <div className="caesar-wheel__row">
          {ALPHABET.split('').map((letter) => (
            <span key={letter}>{letter}</span>
          ))}
        </div>
        <div className="caesar-wheel__row caesar-wheel__row--shifted">
          {ALPHABET.split('').map((letter) => (
            <span key={letter}>{caesarShift(letter, -shift)}</span>
          ))}
        </div>
      </div>
      <div className="challenge-actions">
        <Button variant="secondary" onClick={() => rotate(-1)} aria-label="Rad nach links drehen" disabled={locked}>
          ◀ Drehen
        </Button>
        <span className="caesar-shift serif">{shift}</span>
        <Button variant="secondary" onClick={() => rotate(1)} aria-label="Rad nach rechts drehen" disabled={locked}>
          Drehen ▶
        </Button>
      </div>
      <div className={`caesar-result ${solved ? 'caesar-result--solved' : ''}`}>
        <span className="caesar-message__label">Entschlüsselt</span>
        <span className="caesar-message__text serif">{decoded}</span>
      </div>
    </div>
  );
}

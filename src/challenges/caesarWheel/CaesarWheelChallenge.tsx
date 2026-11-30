import { useEffect, useState } from 'react';
import { caesarShift } from '../../core/cipher/caesar.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './caesarWheel.css';
import { CAESAR_CIPHERTEXT, CAESAR_PLAINTEXT } from './caesarWheelLevel.ts';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function CaesarWheelChallenge({ onSolved }: ChallengeProps) {
  const [shift, setShift] = useState(0);
  const decoded = caesarShift(CAESAR_CIPHERTEXT, -shift);
  const solved = decoded === CAESAR_PLAINTEXT;

  useEffect(() => {
    if (solved) {
      const timer = window.setTimeout(onSolved, 900);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [solved, onSolved]);

  function rotate(delta: number) {
    if (solved) {
      return;
    }
    playSound('tap');
    setShift((current) => (current + delta + 26) % 26);
  }

  return (
    <div className="challenge">
      <div className="caesar-message">
        <span className="caesar-message__label">Geheime Botschaft</span>
        <span className="caesar-message__text serif">{CAESAR_CIPHERTEXT}</span>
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
        <Button variant="secondary" onClick={() => rotate(-1)} aria-label="Rad nach links drehen" disabled={solved}>
          ◀ Drehen
        </Button>
        <span className="caesar-shift serif">{shift}</span>
        <Button variant="secondary" onClick={() => rotate(1)} aria-label="Rad nach rechts drehen" disabled={solved}>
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

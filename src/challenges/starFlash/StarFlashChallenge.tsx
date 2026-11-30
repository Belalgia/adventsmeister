import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { StarIcon } from '../../ui/icons.tsx';
import '../shared/challenge.css';
import './starFlash.css';
import { createRounds, placeStars } from './starFlashLogic.ts';

const ROUNDS = 3;
const FLASH_MS = 1600;

type Phase = 'ready' | 'flash' | 'answer' | 'done';

export function StarFlashChallenge({ onSolved, onFailed }: ChallengeProps) {
  const random = useMemo(() => createRandom(seedFromClock()), []);
  const [counts] = useState(() => createRounds(ROUNDS, 6, 13, random));
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<Phase>('ready');
  const [answer, setAnswer] = useState('');
  const stars = useMemo(() => placeStars(counts[round] ?? 0, random), [counts, round, random]);

  useEffect(() => {
    if (phase !== 'flash') {
      return undefined;
    }
    const timer = window.setTimeout(() => setPhase('answer'), FLASH_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (phase !== 'answer' || answer.trim() === '') {
      return;
    }
    if (Number(answer) !== counts[round]) {
      setPhase('done');
      onFailed();
      return;
    }
    playSound('tap');
    setAnswer('');
    if (round + 1 >= ROUNDS) {
      setPhase('done');
      onSolved();
    } else {
      setRound(round + 1);
      setPhase('ready');
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Runde {round + 1} / {ROUNDS}
        </span>
        <span>{phase === 'flash' ? 'Zähl schnell!' : ''}</span>
      </div>
      <div className="starflash-sky challenge-board" aria-live="polite">
        {phase === 'flash'
          ? stars.map((star, index) => (
              <span key={index} className="starflash-star" style={{ left: `${star.x * 100}%`, top: `${star.y * 100}%` }}>
                <StarIcon size={30} color="var(--color-gold-glow)" />
              </span>
            ))
          : null}
        {phase === 'ready' ? <p className="starflash-hint">Bereit? Die Sterne leuchten nur kurz.</p> : null}
        {phase === 'answer' ? <p className="starflash-hint">Wie viele Sterne waren es?</p> : null}
      </div>
      {phase === 'ready' ? (
        <div className="challenge-actions">
          <Button onClick={() => setPhase('flash')}>Sterne zeigen</Button>
        </div>
      ) : null}
      {phase === 'answer' ? (
        <form className="starflash-form" onSubmit={handleSubmit}>
          <label htmlFor="starflash-input" className="visually-hidden">
            Anzahl der Sterne
          </label>
          <input
            id="starflash-input"
            className="challenge-input"
            inputMode="numeric"
            autoComplete="off"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            autoFocus
          />
          <Button type="submit" fullWidth>
            Antworten
          </Button>
        </form>
      ) : null}
    </div>
  );
}

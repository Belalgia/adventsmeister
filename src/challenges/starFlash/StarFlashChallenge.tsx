import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { createRandom, randomInt, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { StarIcon } from '../../ui/icons.tsx';
import '../shared/challenge.css';
import './starFlash.css';
import { STAR_FLASH_LEVEL as LEVEL } from './starFlashLevel.ts';
import { placeStars, planStarCounts } from './starFlashLogic.ts';

type Phase = 'ready' | 'flash' | 'answer' | 'done';

export function StarFlashChallenge({ onSolved, onFailed }: ChallengeProps) {
  const random = useMemo(() => createRandom(seedFromClock()), []);
  const [plan] = useState(() => planStarCounts(LEVEL.rounds, LEVEL.firstRound, LEVEL.laterRounds, random));
  /** A wrong count replays the round with a new number from the same range. */
  const newCountFor = (roundIndex: number) =>
    roundIndex === 0
      ? randomInt(random, LEVEL.firstRound.min, LEVEL.firstRound.max)
      : randomInt(random, LEVEL.laterRounds.min, LEVEL.laterRounds.max);
  const [count, setCount] = useState(() => plan[0] ?? LEVEL.firstRound.max);
  const [round, setRound] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [lastWrong, setLastWrong] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>('ready');
  const [answer, setAnswer] = useState('');
  const stars = useMemo(() => placeStars(count, random, LEVEL.minDistance), [count, random]);

  useEffect(() => {
    if (phase !== 'flash') {
      return undefined;
    }
    const timer = window.setTimeout(() => setPhase('answer'), LEVEL.flashMs);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (phase !== 'answer' || answer.trim() === '') {
      return;
    }
    setAnswer('');
    if (Number(answer) !== count) {
      const nextMistakes = mistakes + 1;
      setMistakes(nextMistakes);
      if (nextMistakes > LEVEL.maxMistakes) {
        setPhase('done');
        onFailed();
        return;
      }
      // The same round again with a new sky.
      playSound('wrongKey');
      setLastWrong(count);
      setCount(newCountFor(round));
      setPhase('ready');
      return;
    }
    playSound('tap');
    setLastWrong(null);
    if (round + 1 >= LEVEL.rounds) {
      setPhase('done');
      onSolved();
    } else {
      setRound(round + 1);
      setCount(plan[round + 1] ?? LEVEL.laterRounds.max);
      setPhase('ready');
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Runde {round + 1} / {LEVEL.rounds} · Fehler {mistakes} / {LEVEL.maxMistakes}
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
        {phase === 'ready' ? (
          <p className="starflash-hint">
            {lastWrong === null ? 'Bereit? Die Sterne leuchten nur kurz.' : `Es waren ${lastWrong}. Gleich nochmal!`}
          </p>
        ) : null}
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

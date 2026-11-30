import { useEffect, useMemo, useState } from 'react';
import { lampValue } from '../../core/binary/binary.ts';
import { createRandom, randomInt, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { LampRow } from '../../ui/LampRow.tsx';
import '../shared/challenge.css';
import './lightChain.css';

const PLACE_VALUES = [8, 4, 2, 1];
const ROUNDS = 5;
const TIME_LIMIT_MS = 60_000;

type Phase = 'ready' | 'running' | 'done';

export function LightChainChallenge({ onSolved, onFailed }: ChallengeProps) {
  const targets = useMemo(() => {
    const random = createRandom(seedFromClock());
    return Array.from({ length: ROUNDS }, () => randomInt(random, 1, 15));
  }, []);
  const [phase, setPhase] = useState<Phase>('ready');
  const [round, setRound] = useState(0);
  const [lamps, setLamps] = useState<boolean[]>(() => PLACE_VALUES.map(() => false));
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());

  // Ticks the visible countdown.
  useEffect(() => {
    if (phase !== 'running') {
      return undefined;
    }
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Ends the attempt when the time is up.
  useEffect(() => {
    if (phase !== 'running' || deadline === null) {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setPhase('done');
      onFailed();
    }, Math.max(0, deadline - Date.now()));
    return () => window.clearTimeout(timer);
  }, [phase, deadline, onFailed]);

  function start() {
    const startedAt = Date.now();
    setNow(startedAt);
    setDeadline(startedAt + TIME_LIMIT_MS);
    setPhase('running');
  }

  function toggle(index: number) {
    if (phase !== 'running') {
      return;
    }
    playSound('tap');
    const next = lamps.map((on, lampIndex) => (lampIndex === index ? !on : on));
    if (lampValue(next, PLACE_VALUES) !== targets[round]) {
      setLamps(next);
      return;
    }
    if (round + 1 >= ROUNDS) {
      setLamps(next);
      setPhase('done');
      onSolved();
      return;
    }
    setRound(round + 1);
    setLamps(PLACE_VALUES.map(() => false));
  }

  const secondsLeft =
    deadline === null ? TIME_LIMIT_MS / 1000 : Math.max(0, Math.ceil((deadline - now) / 1000));

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Zahl {Math.min(round + 1, ROUNDS)} / {ROUNDS}
        </span>
        <span className={secondsLeft <= 10 ? 'lightchain-time lightchain-time--low' : 'lightchain-time'}>
          {secondsLeft} s
        </span>
      </div>
      <div className="lightchain-target">
        <span className="lightchain-target__label">Zeige mit den Lampen:</span>
        <span className="lightchain-target__value serif">{phase === 'ready' ? '?' : targets[round]}</span>
      </div>
      <LampRow placeValues={PLACE_VALUES} lampsOn={lamps} onToggle={toggle} disabled={phase !== 'running'} />
      {phase === 'ready' ? (
        <div className="challenge-actions">
          <Button onClick={start}>Los geht’s</Button>
        </div>
      ) : null}
    </div>
  );
}

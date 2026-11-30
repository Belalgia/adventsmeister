import { useEffect, useRef, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './nim.css';
import { isValidTake, optimalTake } from './nimLogic.ts';

const START = 15;
const MAX_TAKE = 3;
const ELF_DELAY_MS = 700;

export function NimChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [remaining, setRemaining] = useState(START);
  const [elfTurn, setElfTurn] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function take(amount: number) {
    if (finished || elfTurn || !isValidTake(remaining, amount, MAX_TAKE)) {
      return;
    }
    playSound('tap');
    const afterPlayer = remaining - amount;
    setRemaining(afterPlayer);
    setLog((entries) => [`Du nimmst ${amount}.`, ...entries]);
    if (afterPlayer === 0) {
      setFinished(true);
      onFailed();
      return;
    }
    setElfTurn(true);
    timer.current = window.setTimeout(() => {
      const elfAmount = optimalTake(afterPlayer, MAX_TAKE);
      const afterElf = afterPlayer - elfAmount;
      setRemaining(afterElf);
      setLog((entries) => [`Der Wichtel nimmt ${elfAmount}.`, ...entries]);
      setElfTurn(false);
      if (afterElf === 0) {
        setFinished(true);
        onSolved();
      }
    }, ELF_DELAY_MS);
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Übrig: {remaining}</span>
        <span>{finished ? '' : elfTurn ? 'Der Wichtel überlegt …' : 'Du bist dran.'}</span>
      </div>
      <div className="nim-plate challenge-board" aria-label={`${remaining} Plätzchen auf dem Teller`}>
        {Array.from({ length: remaining }, (_, index) => (
          <span key={index} className="nim-cookie" aria-hidden="true">
            🍪
          </span>
        ))}
      </div>
      <div className="challenge-actions">
        {[1, 2, 3].map((amount) => (
          <Button key={amount} onClick={() => take(amount)} disabled={finished || elfTurn || amount > remaining}>
            {amount} nehmen
          </Button>
        ))}
      </div>
      <ul className="nim-log">
        {log.slice(0, 4).map((entry, index) => (
          <li key={log.length - index}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}

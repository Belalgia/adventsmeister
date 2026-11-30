import { useEffect, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './jugs.css';
import { applyJugAction, reachesTarget, type JugAction, type JugCapacities, type Jugs } from './jugsLogic.ts';

const CAPACITIES: JugCapacities = { small: 3, large: 5 };
const TARGET = 4;

function Jug({ label, amount, capacity }: { label: string; amount: number; capacity: number }) {
  return (
    <div className="jug">
      <div className="jug__vessel" style={{ height: `${60 + capacity * 24}px` }}>
        <div className="jug__wine" style={{ height: `${(amount / capacity) * 100}%` }} />
        <span className="jug__amount serif">{amount} l</span>
      </div>
      <span className="jug__label">{label}</span>
    </div>
  );
}

export function JugsChallenge({ onSolved }: ChallengeProps) {
  const [jugs, setJugs] = useState<Jugs>({ small: 0, large: 0 });
  const [steps, setSteps] = useState(0);
  const solved = reachesTarget(jugs, TARGET);

  useEffect(() => {
    if (solved) {
      const timer = window.setTimeout(onSolved, 700);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [solved, onSolved]);

  function act(action: JugAction) {
    if (solved) {
      return;
    }
    playSound('tap');
    setJugs((current) => applyJugAction(current, CAPACITIES, action));
    setSteps((count) => count + 1);
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Schritte: {steps}</span>
        <span>Ziel: genau {TARGET} l</span>
      </div>
      <div className="jugs-row">
        <Jug label={`Krug ${CAPACITIES.small} l`} amount={jugs.small} capacity={CAPACITIES.small} />
        <Jug label={`Krug ${CAPACITIES.large} l`} amount={jugs.large} capacity={CAPACITIES.large} />
      </div>
      <div className="jugs-actions">
        <Button variant="secondary" onClick={() => act('fillSmall')}>3 l füllen</Button>
        <Button variant="secondary" onClick={() => act('fillLarge')}>5 l füllen</Button>
        <Button variant="secondary" onClick={() => act('emptySmall')}>3 l leeren</Button>
        <Button variant="secondary" onClick={() => act('emptyLarge')}>5 l leeren</Button>
        <Button variant="secondary" onClick={() => act('pourSmallToLarge')}>3 l → 5 l</Button>
        <Button variant="secondary" onClick={() => act('pourLargeToSmall')}>5 l → 3 l</Button>
      </div>
      <div className="challenge-actions">
        <Button
          variant="secondary"
          onClick={() => {
            setJugs({ small: 0, large: 0 });
            setSteps(0);
          }}
        >
          Neu starten
        </Button>
      </div>
    </div>
  );
}

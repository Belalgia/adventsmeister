import { useEffect, useState } from 'react';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './jugs.css';
import { applyJugAction, reachesTarget, type JugAction, type JugCapacities, type Jugs } from './jugsLogic.ts';

const SOLVED_DELAY_MS = 700;

interface JugsGameProps {
  capacities: JugCapacities;
  target: number;
  maxSteps: number;
  onSolved: () => void;
  onFailed: () => void;
}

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

/** Two jugs, fill / empty / pour, until one holds exactly the target amount. */
export function JugsGame({ capacities, target, maxSteps, onSolved, onFailed }: JugsGameProps) {
  const [jugs, setJugs] = useState<Jugs>({ small: 0, large: 0 });
  const [steps, setSteps] = useState(0);
  const solved = reachesTarget(jugs, target);
  const outOfSteps = !solved && steps >= maxSteps;

  useEffect(() => {
    if (solved) {
      const timer = window.setTimeout(onSolved, SOLVED_DELAY_MS);
      return () => window.clearTimeout(timer);
    }
    if (outOfSteps) {
      onFailed();
    }
    return undefined;
  }, [solved, outOfSteps, onSolved, onFailed]);

  function act(action: JugAction) {
    if (solved || outOfSteps) {
      return;
    }
    playSound('tap');
    setJugs((current) => applyJugAction(current, capacities, action));
    setSteps((count) => count + 1);
  }

  const small = `${capacities.small} l`;
  const large = `${capacities.large} l`;

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Schritte: {steps} / {maxSteps}
        </span>
        <span>Ziel: genau {target} l</span>
      </div>
      <div className="jugs-row">
        <Jug label={`Krug ${small}`} amount={jugs.small} capacity={capacities.small} />
        <Jug label={`Krug ${large}`} amount={jugs.large} capacity={capacities.large} />
      </div>
      <div className="jugs-actions">
        <Button variant="secondary" onClick={() => act('fillSmall')}>
          {small} füllen
        </Button>
        <Button variant="secondary" onClick={() => act('fillLarge')}>
          {large} füllen
        </Button>
        <Button variant="secondary" onClick={() => act('emptySmall')}>
          {small} leeren
        </Button>
        <Button variant="secondary" onClick={() => act('emptyLarge')}>
          {large} leeren
        </Button>
        <Button variant="secondary" onClick={() => act('pourSmallToLarge')}>
          {small} → {large}
        </Button>
        <Button variant="secondary" onClick={() => act('pourLargeToSmall')}>
          {large} → {small}
        </Button>
      </div>
    </div>
  );
}

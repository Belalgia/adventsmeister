import { useEffect, useMemo, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './pipes.css';
import { PIPES_LEVEL as LEVEL } from './pipesLevel.ts';
import { openingsOf, traceFlow, turn, EAST, NORTH, SOUTH, WEST, type Pipe } from './pipesLogic.ts';

const HALF_SEGMENTS: [number, string][] = [
  [NORTH, 'M50 50 L50 0'],
  [EAST, 'M50 50 L100 50'],
  [SOUTH, 'M50 50 L50 100'],
  [WEST, 'M50 50 L0 50'],
];

function PipeTile({ pipe, filled }: { pipe: Pipe; filled: boolean }) {
  const openings = openingsOf(pipe);
  const segments = HALF_SEGMENTS.filter(([side]) => openings & side).map(([, path]) => path);
  return (
    <svg viewBox="0 0 100 100" className="pipe-tile__svg" aria-hidden="true">
      {segments.map((path) => (
        <path key={path} d={path} className="pipe-tile__pipe" />
      ))}
      {segments.map((path) => (
        <path key={`${path}-inner`} d={path} className={filled ? 'pipe-tile__cocoa' : 'pipe-tile__empty'} />
      ))}
    </svg>
  );
}

/** Turn the pipes until the hot cocoa reaches the cup. */
export function PipesChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [pipes, setPipes] = useState<readonly Pipe[]>(LEVEL.pipes);
  const [turns, setTurns] = useState(0);
  const flow = useMemo(() => traceFlow(LEVEL, pipes), [pipes]);
  const won = flow.reachesCup;
  const lost = !won && turns >= LEVEL.maxTurns;

  useEffect(() => {
    if (won) {
      const timer = window.setTimeout(onSolved, 900);
      return () => window.clearTimeout(timer);
    }
    if (lost) {
      onFailed();
    }
    return undefined;
  }, [won, lost, onSolved, onFailed]);

  function tap(index: number) {
    if (won || lost) {
      return;
    }
    playSound('tap');
    setPipes(turn(pipes, index));
    setTurns(turns + 1);
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Drehungen: {turns} / {LEVEL.maxTurns}
        </span>
        <span>{won ? 'Der Kakao ist da!' : ''}</span>
      </div>
      <div className="pipes-frame challenge-board">
        <span className="pipes-frame__pot" aria-hidden="true">
          🫖
        </span>
        <div className="pipes-grid" style={{ gridTemplateColumns: `repeat(${LEVEL.size}, minmax(0, 1fr))` }}>
          {pipes.map((pipe, index) => (
            <button key={index} type="button" className="pipe-tile" onClick={() => tap(index)} aria-label={`Rohr ${index + 1} drehen`}>
              <PipeTile pipe={pipe} filled={flow.filled.includes(index)} />
            </button>
          ))}
        </div>
        <span className={`pipes-frame__cup ${won ? 'pipes-frame__cup--full' : ''}`} aria-hidden="true">
          ☕
        </span>
      </div>
    </div>
  );
}

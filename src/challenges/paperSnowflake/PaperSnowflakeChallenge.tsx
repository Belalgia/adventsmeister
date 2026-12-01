import { useEffect, useMemo, useState } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './paperSnowflake.css';
import { PAPER_SNOWFLAKE_MAX_MISTAKES as MAX_MISTAKES, PAPER_SNOWFLAKE_QUARTERS } from './paperSnowflakeLevel.ts';
import { createRound, type Pattern } from './paperSnowflakeLogic.ts';

/** A sheet of paper drawn as a grid; cut-out cells show the dark background. */
function Sheet({ pattern, folds = false }: { pattern: Pattern; folds?: boolean }) {
  const rows = pattern.length;
  const columns = pattern[0]?.length ?? 0;
  return (
    <svg viewBox={`0 0 ${columns} ${rows}`} className="paper-sheet" aria-hidden="true">
      <rect width={columns} height={rows} fill="#F7F9FC" />
      {pattern.flatMap((row, y) =>
        [...row].map((cell, x) => (cell === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0E2A20" /> : null)),
      )}
      {folds ? (
        <g stroke="#A8262B" strokeWidth="0.12" strokeDasharray="0.35 0.25">
          <line x1={columns} y1="0" x2={columns} y2={rows} />
          <line x1="0" y1={rows} x2={columns} y2={rows} />
        </g>
      ) : null}
    </svg>
  );
}

/** Which snowflake appears when the folded paper is opened? */
export function PaperSnowflakeChallenge({ onSolved, onFailed }: ChallengeProps) {
  const rounds = useMemo(() => {
    const random = createRandom(seedFromClock());
    return PAPER_SNOWFLAKE_QUARTERS.map((quarter) => createRound(quarter, random));
  }, []);
  const [roundIndex, setRoundIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const won = roundIndex >= rounds.length;
  const lost = mistakes > MAX_MISTAKES;

  useEffect(() => {
    if (won) {
      onSolved();
    } else if (lost) {
      onFailed();
    }
  }, [won, lost, onSolved, onFailed]);

  const round = rounds[roundIndex];
  if (!round) {
    return null;
  }

  function choose(option: number) {
    if (won || lost || !round) {
      return;
    }
    if (option === round.correct) {
      playSound('tap');
      setWrong(null);
      setRoundIndex(roundIndex + 1);
    } else {
      playSound('wrongKey');
      setWrong(option);
      setMistakes(mistakes + 1);
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Blatt {roundIndex + 1} / {rounds.length} · Fehler {mistakes} / {MAX_MISTAKES}
        </span>
      </div>
      <div className="paper-folded challenge-board">
        <Sheet pattern={round.quarter} folds />
        <p className="paper-folded__legend">
          Zweimal gefaltet. Die <span className="paper-folded__fold">gestrichelten Kanten</span> sind die Falze.
        </p>
      </div>
      <div className="paper-options challenge-board">
        {round.options.map((option, index) => (
          <button
            key={index}
            type="button"
            className={`paper-option ${wrong === index ? 'paper-option--wrong' : ''}`}
            onClick={() => choose(index)}
            disabled={wrong === index}
            aria-label={`Muster ${index + 1}`}
          >
            <Sheet pattern={option} />
          </button>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { ART, ART_NAMES } from '../../ui/art/artCatalog.tsx';
import { ArtCanvas } from '../../ui/art/christmasArt.tsx';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import '../shared/challenge.css';
import './zoomOut.css';
import { ZOOM_OUT_LEVEL as LEVEL } from './zoomOutLevel.ts';
import { planRounds } from './zoomOutLogic.ts';

/** A detail grows into the whole picture. Name it as early as you can. */
export function ZoomOutChallenge({ onSolved, onFailed }: ChallengeProps) {
  const rounds = useMemo(() => planRounds(ART_NAMES, LEVEL, createRandom(seedFromClock())), []);
  const [roundIndex, setRoundIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [wrongOption, setWrongOption] = useState<string | null>(null);
  const won = roundIndex >= rounds.length;
  const lost = mistakes > LEVEL.maxMistakes;
  const remainingMs = useCountdown(LEVEL.durationMs, onFailed, !won && !lost);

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
  const [focusX, focusY] = ART[round.art].focus;
  const zoomStyle = {
    '--zoom-start': LEVEL.startScale,
    '--zoom-duration': `${LEVEL.zoomMs}ms`,
    transformOrigin: `${focusX}% ${focusY}%`,
  } as CSSProperties;

  function answer(option: string) {
    if (won || lost || !round) {
      return;
    }
    if (option === round.art) {
      playSound('tap');
      setWrongOption(null);
      setRoundIndex((index) => index + 1);
    } else {
      playSound('wrongKey');
      setWrongOption(option);
      setMistakes((count) => count + 1);
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Bild {roundIndex + 1} / {rounds.length} · Fehler {mistakes} / {LEVEL.maxMistakes}
        </span>
        <Countdown remainingMs={remainingMs} />
      </div>
      <div className="zoom-frame challenge-board">
        {/* The key restarts the zoom animation for every new picture. */}
        <div key={roundIndex} className="zoom-frame__picture" style={zoomStyle}>
          <ArtCanvas label="Gesuchtes Bild">{ART[round.art].draw()}</ArtCanvas>
        </div>
      </div>
      <div className="zoom-options challenge-board">
        {round.options.map((option) => (
          <button
            key={option}
            type="button"
            className={`zoom-option ${wrongOption === option ? 'zoom-option--wrong' : ''}`}
            onClick={() => answer(option)}
            disabled={wrongOption === option}
          >
            {ART[option].label}
          </button>
        ))}
      </div>
    </div>
  );
}

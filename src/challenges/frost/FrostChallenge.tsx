import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { ART, ART_NAMES } from '../../ui/art/artCatalog.tsx';
import { ArtCanvas } from '../../ui/art/christmasArt.tsx';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import { planRounds } from '../zoomOut/zoomOutLogic.ts';
import '../shared/challenge.css';
import '../zoomOut/zoomOut.css';
import './frost.css';
import { FROST_LEVEL as LEVEL, FROST_PLAN } from './frostLevel.ts';
import { coverWithFrost, createFrostTexture, wipe } from './frostPainter.ts';

type Tool = 'finger' | 'dryer';

/** The window is frozen. Wipe the frost away and say what is behind it, before it freezes again. */
export function FrostChallenge({ onSolved, onFailed }: ChallengeProps) {
  const rounds = useMemo(() => planRounds(ART_NAMES, FROST_PLAN, createRandom(seedFromClock())), []);
  const [roundIndex, setRoundIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [wrongOption, setWrongOption] = useState<string | null>(null);
  const [tool, setTool] = useState<Tool>('finger');
  const [dryerLeft, setDryerLeft] = useState<number>(LEVEL.dryerUses);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textureRef = useRef<HTMLCanvasElement | null>(null);
  const won = roundIndex >= rounds.length;
  const lost = mistakes > LEVEL.maxMistakes;
  const running = !won && !lost;
  const remainingMs = useCountdown(LEVEL.durationMs, onFailed, running);

  useEffect(() => {
    if (won) {
      onSolved();
    } else if (lost) {
      onFailed();
    }
  }, [won, lost, onSolved, onFailed]);

  // A fresh, fully frozen window for every picture.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !running) {
      return;
    }
    const size = Math.round(canvas.clientWidth * (window.devicePixelRatio || 1));
    canvas.width = size;
    canvas.height = size;
    textureRef.current = createFrostTexture(size);
    coverWithFrost(canvas, textureRef.current);
  }, [roundIndex, running]);

  // The frost grows back slowly.
  useEffect(() => {
    if (!running) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      const canvas = canvasRef.current;
      const texture = textureRef.current;
      if (canvas && texture) {
        coverWithFrost(canvas, texture, LEVEL.regrowAlpha);
      }
    }, LEVEL.regrowEveryMs);
    return () => window.clearInterval(timer);
  }, [running]);

  const wipeAt = useCallback((event: PointerEvent<HTMLCanvasElement>, radiusShare: number, strength: number) => {
    const canvas = event.currentTarget;
    const bounds = canvas.getBoundingClientRect();
    const scale = canvas.width / bounds.width;
    wipe(canvas, (event.clientX - bounds.left) * scale, (event.clientY - bounds.top) * scale, radiusShare * canvas.width, strength);
  }, []);

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    if (!running) {
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    if (tool === 'dryer') {
      if (dryerLeft > 0) {
        playSound('fragmentSparkle');
        wipeAt(event, LEVEL.dryerRadius, 1);
        setDryerLeft(dryerLeft - 1);
        if (dryerLeft - 1 === 0) {
          setTool('finger');
        }
      }
      return;
    }
    wipeAt(event, LEVEL.fingerRadius, LEVEL.fingerStrength);
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    if (running && tool === 'finger' && event.buttons !== 0) {
      wipeAt(event, LEVEL.fingerRadius, LEVEL.fingerStrength);
    }
  }

  const round = rounds[roundIndex];

  function answer(option: string) {
    if (!running || !round) {
      return;
    }
    if (option === round.art) {
      playSound('tap');
      setWrongOption(null);
      setDryerLeft(LEVEL.dryerUses);
      setTool('finger');
      setRoundIndex((index) => index + 1);
    } else {
      playSound('wrongKey');
      setWrongOption(option);
      setMistakes((count) => count + 1);
    }
  }

  if (!round) {
    return null;
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Bild {roundIndex + 1} / {rounds.length} · Fehler {mistakes} / {LEVEL.maxMistakes}
        </span>
        <Countdown remainingMs={remainingMs} />
      </div>
      <div className="frost-window challenge-board">
        <ArtCanvas label="Bild hinter dem Frost">{ART[round.art].draw()}</ArtCanvas>
        <canvas
          ref={canvasRef}
          className="frost-window__ice"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          aria-label="Gefrorene Scheibe, zum Freiwischen streichen"
        />
      </div>
      <div className="frost-tools challenge-board" role="radiogroup" aria-label="Werkzeug">
        <button
          type="button"
          role="radio"
          aria-checked={tool === 'finger'}
          className={`frost-tool ${tool === 'finger' ? 'frost-tool--active' : ''}`}
          onClick={() => setTool('finger')}
        >
          ☝️ Finger
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={tool === 'dryer'}
          className={`frost-tool ${tool === 'dryer' ? 'frost-tool--active' : ''}`}
          onClick={() => setTool('dryer')}
          disabled={dryerLeft === 0}
        >
          💨 Föhn ({dryerLeft})
        </button>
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

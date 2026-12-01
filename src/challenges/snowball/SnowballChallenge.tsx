import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './snowball.css';
import { SNOWBALL_COURSE as COURSE } from './snowballLevel.ts';
import { radiusAt, startState, step, type SnowballState } from './snowballLogic.ts';

/** Height of the visible slope in slope widths, and where the ball sits on screen. */
const VIEW_HEIGHT = 1.6;
const BALL_SCREEN_Y = 0.35;

/** Steer the growing snowball through all gates. */
export function SnowballChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [state, setState] = useState<SnowballState>(startState);
  const [running, setRunning] = useState(false);
  const [triesLeft, setTriesLeft] = useState(COURSE.tries);
  const stateRef = useRef(state);
  const targetX = useRef(0.5);
  const fieldRef = useRef<SVGSVGElement>(null);
  // Called once when a run ends; the frame loop always reaches the latest version through the ref.
  const endRunRef = useRef<(status: SnowballState['status']) => void>(() => undefined);

  useEffect(() => {
    endRunRef.current = (status) => {
      if (status === 'finished') {
        playSound('challengeWon');
        onSolved();
        return;
      }
      playSound('fail');
      const left = triesLeft - 1;
      setTriesLeft(left);
      if (left <= 0) {
        onFailed();
      }
    };
  });

  useEffect(() => {
    if (!running) {
      return undefined;
    }
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // Cap the step so a stalled frame never jumps through a gate.
      const seconds = Math.min(0.05, (now - last) / 1000);
      last = now;
      const next = step(COURSE, stateRef.current, targetX.current, seconds);
      stateRef.current = next;
      setState(next);
      if (next.status === 'rolling') {
        frame = window.requestAnimationFrame(tick);
      } else {
        setRunning(false);
        endRunRef.current(next.status);
      }
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [running]);

  function start() {
    const fresh = startState();
    stateRef.current = fresh;
    targetX.current = 0.5;
    setState(fresh);
    setRunning(true);
  }

  function steer(event: PointerEvent<SVGSVGElement>) {
    const bounds = fieldRef.current?.getBoundingClientRect();
    if (bounds) {
      targetX.current = (event.clientX - bounds.left) / bounds.width;
    }
  }

  // Everything is drawn relative to the ball: the slope scrolls up while the ball rolls down.
  const toScreenY = (distance: number) => (distance - state.distance + BALL_SCREEN_Y * VIEW_HEIGHT) * 100;
  const radius = radiusAt(COURSE, state.distance);
  const canStart = !running && state.status !== 'finished' && triesLeft > 0;

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Tore: {state.passed} / {COURSE.gates.length}
        </span>
        <span>Versuche übrig: {triesLeft}</span>
      </div>
      <svg
        ref={fieldRef}
        className="snowball-slope challenge-board"
        viewBox={`0 0 100 ${VIEW_HEIGHT * 100}`}
        onPointerDown={steer}
        onPointerMove={steer}
        role="application"
        aria-label="Hang mit Toren, zum Lenken nach links oder rechts tippen und ziehen"
      >
        <rect width="100" height={VIEW_HEIGHT * 100} className="snowball-slope__snow" />
        {COURSE.gates.map((gate, index) => {
          const y = toScreenY(gate.at);
          if (y < -10 || y > VIEW_HEIGHT * 100 + 10) {
            return null;
          }
          const left = (gate.center - gate.width / 2) * 100;
          const right = (gate.center + gate.width / 2) * 100;
          const done = index < state.passed;
          return (
            <g key={index} className={done ? 'snowball-gate snowball-gate--done' : 'snowball-gate'}>
              <line x1={left} y1={y} x2={right} y2={y} className="snowball-gate__line" />
              <rect x={left - 1.5} y={y - 9} width="3" height="10" className="snowball-gate__pole" />
              <rect x={right - 1.5} y={y - 9} width="3" height="10" className="snowball-gate__pole" />
              <path d={`M${left + 1.5} ${y - 9} l6 2.5 l-6 2.5 Z`} className="snowball-gate__flag" />
              <path d={`M${right - 1.5} ${y - 9} l-6 2.5 l6 2.5 Z`} className="snowball-gate__flag" />
            </g>
          );
        })}
        <circle cx={state.x * 100} cy={BALL_SCREEN_Y * VIEW_HEIGHT * 100} r={radius * 100} className="snowball-ball" />
      </svg>
      {canStart ? (
        <div className="challenge-actions">
          <Button onClick={start}>{state.status === 'missed' ? 'Nochmal rollen' : 'Los!'}</Button>
        </div>
      ) : null}
    </div>
  );
}

import { useEffect, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './nikolausHouse.css';
import {
  HOUSE_EDGES,
  HOUSE_POINTS,
  drawTo,
  edgeKey,
  emptyDrawing,
  isHouseComplete,
  isStuck,
} from './nikolausLogic.ts';

const SCALE = 120;
const PADDING = 30;

function toSvg(index: number) {
  const point = HOUSE_POINTS[index] ?? { x: 0, y: 0 };
  return { x: PADDING + point.x * SCALE, y: PADDING + point.y * SCALE };
}

export function NikolausHouseChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [drawing, setDrawing] = useState(emptyDrawing);
  const [message, setMessage] = useState('Tippe einen Startpunkt an.');
  const complete = isHouseComplete(drawing);
  const stuck = !complete && isStuck(drawing);

  useEffect(() => {
    if (complete) {
      onSolved();
    } else if (stuck) {
      onFailed();
    }
  }, [complete, stuck, onSolved, onFailed]);

  function handlePoint(index: number) {
    if (complete || stuck) {
      return;
    }
    const result = drawTo(drawing, index);
    if (!result.ok) {
      setMessage('Diese Linie gibt es nicht oder sie ist schon gezeichnet.');
      return;
    }
    playSound('tap');
    setDrawing(result.state);
    setMessage(isStuck(result.state) ? 'Festgefahren!' : '');
  }

  const current = drawing.path[drawing.path.length - 1];
  const size = PADDING * 2 + SCALE * 2;

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Linien: {drawing.used.size} / {HOUSE_EDGES.length}
        </span>
      </div>
      <svg className="nikolaus-house challenge-board" viewBox={`0 0 ${size} ${size}`} role="group" aria-label="Haus vom Nikolaus">
        {HOUSE_EDGES.map(([a, b]) => {
          const from = toSvg(a);
          const to = toSvg(b);
          const drawn = drawing.used.has(edgeKey(a, b));
          return (
            <line
              key={edgeKey(a, b)}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className={drawn ? 'nikolaus-edge nikolaus-edge--drawn' : 'nikolaus-edge'}
            />
          );
        })}
        {HOUSE_POINTS.map((_, index) => {
          const position = toSvg(index);
          return (
            <g key={index}>
              <circle
                cx={position.x}
                cy={position.y}
                r={current === index ? 16 : 13}
                className={current === index ? 'nikolaus-point nikolaus-point--current' : 'nikolaus-point'}
              />
              <circle
                cx={position.x}
                cy={position.y}
                r={28}
                className="nikolaus-hit"
                role="button"
                aria-label={`Punkt ${index + 1}`}
                onClick={() => handlePoint(index)}
              />
            </g>
          );
        })}
      </svg>
      <p className="challenge-message">{message}</p>
    </div>
  );
}

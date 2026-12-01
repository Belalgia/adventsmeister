import { useEffect, useState } from 'react';
import { playSound } from '../../../services/sound/soundService.ts';
import { Button } from '../../../ui/Button.tsx';
import { minutesBetween, routeMinutes, shortestMinutes, type RouteLevel } from './routeLogic.ts';

interface RouteGameProps {
  level: RouteLevel;
  onSolved: () => void;
  onFailed: () => void;
}

/** Tap the places of the route one after another, then take off. */
export function RouteGame({ level, onSolved, onFailed }: RouteGameProps) {
  const [route, setRoute] = useState<string[]>([level.start]);
  const [tries, setTries] = useState(0);
  const [message, setMessage] = useState('');
  const [won, setWon] = useState(false);
  const minutes = routeMinutes(level, route) ?? 0;
  const end = route[route.length - 1] ?? level.start;

  useEffect(() => {
    if (won) {
      const timer = window.setTimeout(onSolved, 900);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [won, onSolved]);

  function tapPlace(id: string) {
    if (won) {
      return;
    }
    const index = route.indexOf(id);
    if (index !== -1) {
      // Tapping a place on the route takes the route back to it.
      setRoute(route.slice(0, index + 1));
      return;
    }
    if (minutesBetween(level, end, id) === null) {
      playSound('wrongKey');
      setMessage('Dorthin gibt es von hier keine Flugroute.');
      return;
    }
    playSound('tap');
    setMessage('');
    setRoute([...route, id]);
  }

  function takeOff() {
    if (end !== level.goal) {
      return;
    }
    const used = tries + 1;
    setTries(used);
    if (minutes === shortestMinutes(level)) {
      playSound('fragmentSparkle');
      setMessage(`${minutes} Minuten. Schneller geht es nicht!`);
      setWon(true);
      return;
    }
    if (used >= level.maxTries) {
      onFailed();
      return;
    }
    playSound('wrongKey');
    setMessage(`${minutes} Minuten. Der Weihnachtsmann schüttelt den Kopf: „Das geht schneller.“`);
    setRoute([level.start]);
  }

  const place = (id: string) => level.places.find((candidate) => candidate.id === id);

  return (
    <div className="route">
      <div className="challenge-status">
        <span>Flugzeit: {minutes} Min.</span>
        <span>
          Versuche {tries} / {level.maxTries}
        </span>
      </div>
      <svg className="route__map" viewBox="0 0 100 120" role="group" aria-label="Flugkarte">
        {level.connections.map(({ from, to, minutes: connectionMinutes }) => {
          const a = place(from);
          const b = place(to);
          if (!a || !b) {
            return null;
          }
          const used = route.some((id, index) => index > 0 && ((route[index - 1] === from && id === to) || (route[index - 1] === to && id === from)));
          return (
            <g key={`${from}-${to}`}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={`route__line ${used ? 'route__line--used' : ''}`} />
              <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 1.5} className="route__minutes" textAnchor="middle">
                {connectionMinutes}
              </text>
            </g>
          );
        })}
        {level.places.map((candidate) => (
          <g key={candidate.id} onClick={() => tapPlace(candidate.id)} className="route__place" role="button" aria-label={candidate.name}>
            <circle cx={candidate.x} cy={candidate.y} r="5" className={route.includes(candidate.id) ? 'route__dot route__dot--on' : 'route__dot'} />
            <text x={candidate.x} y={candidate.y + 9.5} textAnchor="middle" className="route__name">
              {candidate.name}
            </text>
          </g>
        ))}
      </svg>
      <p className="route__message">{message}</p>
      <div className="challenge-actions">
        <Button onClick={takeOff} disabled={end !== level.goal || won}>
          Losfliegen
        </Button>
      </div>
    </div>
  );
}

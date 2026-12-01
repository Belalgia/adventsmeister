import { actStatus, revealedLetters } from './adventureLogic.ts';
import { ACTS } from './adventureStory.ts';

/** Positions of the acts on the map (viewBox 0 0 300 360), from the ice castle up into the sky. */
const POSITIONS: readonly { x: number; y: number; labelX: number; anchor: 'start' | 'end' }[] = [
  { x: 60, y: 320, labelX: 82, anchor: 'start' },
  { x: 150, y: 228, labelX: 128, anchor: 'end' },
  { x: 168, y: 132, labelX: 144, anchor: 'end' },
  { x: 214, y: 44, labelX: 192, anchor: 'end' },
];

const PATH = 'M60 320 C 190 300, 230 260, 150 228 S 60 160, 168 132 S 260 80, 214 44';

interface AdventureMapProps {
  code: string;
  finishedActs: number;
  /** Act finished a moment ago; its letter gets a short highlight. */
  justFinished: number | null;
}

/** The map of the adventure: the four acts on their way and the golden letters found so far. */
export function AdventureMap({ code, finishedActs, justFinished }: AdventureMapProps) {
  const letters = revealedLetters(code, finishedActs);

  return (
    <section className="adventure-map">
      <header className="adventure-map__header">
        <h2 className="adventure-map__title serif">Heiligabend</h2>
        <p className="adventure-map__subtitle">Die Rettung der Weihnacht</p>
      </header>
      <div className="adventure-map__code" aria-label={`Goldene Buchstaben: ${letters.join(' ')}`}>
        {letters.map((letter, index) => (
          <span
            key={index}
            className={[
              'adventure-map__digit serif',
              letter === '?' ? 'adventure-map__digit--open' : '',
              justFinished === index ? 'adventure-map__digit--new' : '',
            ].join(' ')}
          >
            {letter}
          </span>
        ))}
      </div>
      <svg className="adventure-map__svg" viewBox="0 0 300 360" role="img" aria-label="Karte des Abenteuers">
        <path d={PATH} className="adventure-map__path" />
        {ACTS.map((act, index) => {
          const position = POSITIONS[index];
          if (!position) {
            return null;
          }
          const status = actStatus(index, finishedActs);
          return (
            <g key={act.id} className={`adventure-map__station adventure-map__station--${status}`}>
              <circle cx={position.x} cy={position.y} r={status === 'current' ? 17 : 14} />
              <text x={position.x} y={position.y + 5} textAnchor="middle" className="adventure-map__station-mark">
                {status === 'done' ? '✓' : index + 1}
              </text>
              <text x={position.labelX} y={position.y - 4} textAnchor={position.anchor} className="adventure-map__label">
                {act.name}
              </text>
              <text x={position.labelX} y={position.y + 12} textAnchor={position.anchor} className="adventure-map__place">
                {act.place}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}

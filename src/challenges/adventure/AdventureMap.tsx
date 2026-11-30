import { revealedCodeParts, stationStatus } from './adventureLogic.ts';
import { STATIONS } from './adventureStory.ts';

/** Positions of the stations on the map (viewBox 0 0 300 360), from the workshop up to the take-off. */
const POSITIONS: readonly { x: number; y: number; labelX: number; anchor: 'start' | 'end' }[] = [
  { x: 60, y: 320, labelX: 82, anchor: 'start' },
  { x: 150, y: 228, labelX: 172, anchor: 'start' },
  { x: 168, y: 132, labelX: 144, anchor: 'end' },
  { x: 214, y: 44, labelX: 192, anchor: 'end' },
];

const PATH = 'M60 320 C 190 300, 230 260, 150 228 S 60 160, 168 132 S 260 80, 214 44';

interface AdventureMapProps {
  code: string;
  finishedStations: number;
  /** Station finished a moment ago; its digit gets a short highlight. */
  justFinished: number | null;
}

export function AdventureMap({ code, finishedStations, justFinished }: AdventureMapProps) {
  const parts = revealedCodeParts(code, finishedStations, STATIONS.length);

  return (
    <section className="adventure-map">
      <header className="adventure-map__header">
        <h2 className="adventure-map__title serif">Heiligabend</h2>
        <p className="adventure-map__subtitle">Die Nacht des Schlittens</p>
      </header>
      <div className="adventure-map__code" aria-label={`Gefundene Ziffern: ${parts.join(' ')}`}>
        {parts.map((part, index) => (
          <span
            key={index}
            className={[
              'adventure-map__digit serif',
              part === '?' ? 'adventure-map__digit--open' : '',
              justFinished === index ? 'adventure-map__digit--new' : '',
            ].join(' ')}
          >
            {part}
          </span>
        ))}
      </div>
      <svg className="adventure-map__svg" viewBox="0 0 300 360" role="img" aria-label="Karte des Abenteuers">
        <path d={PATH} className="adventure-map__path" />
        {STATIONS.map((station, index) => {
          const position = POSITIONS[index];
          if (!position) {
            return null;
          }
          const status = stationStatus(index, finishedStations);
          return (
            <g key={station.id} className={`adventure-map__station adventure-map__station--${status}`}>
              <circle cx={position.x} cy={position.y} r={status === 'current' ? 17 : 14} />
              <text x={position.x} y={position.y + 5} textAnchor="middle" className="adventure-map__station-mark">
                {status === 'done' ? '✓' : index + 1}
              </text>
              <text x={position.labelX} y={position.y + 5} textAnchor={position.anchor} className="adventure-map__label">
                {station.name}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}

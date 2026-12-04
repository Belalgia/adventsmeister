import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { CastFigure, FEET_FROM_BOTTOM, FIGURE_ASPECT } from './CastFigure.tsx';
import {
  arrangeCast,
  CAST,
  chooseScripts,
  fillName,
  GREETERS,
  lineForTap,
  seededRandom,
  type Activity,
  type CastId,
  type CastMember,
  type Spot,
  type Stage,
} from './finaleCast.ts';
import './FinaleCast.css';

interface FinaleCastProps {
  recipientName: string;
  giftLocation: string | undefined;
  /** The calendar grid; the figures sit on its doors. */
  gridRef: RefObject<HTMLDivElement | null>;
}

interface Measurements {
  stage: Stage;
  /** Width of one door: figures grow and shrink with the calendar. */
  doorWidth: number;
  layerWidth: number;
}

interface Bubble {
  key: string;
  speaker: CastMember;
  text: string;
  /** Seconds before the bubble pops up. */
  delay: number;
  /** Disappears again after a few seconds, to make room for the next greeting. */
  brief: boolean;
}

const ACTIVITY_LABELS: Record<Activity, string> = {
  wave: 'winkt dir zu',
  jump: 'hüpft vor Freude',
  sway: 'schunkelt zur Musik',
  sleep: 'macht ein Nickerchen',
  cookie: 'nascht ein Plätzchen',
};

/** Horizontal positions in the snow, as a share of the calendar width. */
const SNOW_POSITIONS = [0.115, 0.28, 0.72, 0.885];
/** The snow line: this far between the last row of doors and the bottom edge. */
const SNOW_DEPTH = 0.8;
/** Feet a little below the top edge of a door: the figure sits on the frame. */
const DOOR_SEAT_OFFSET = 4;
const BUBBLE_MAX_WIDTH = 150;
const BUBBLE_MARGIN = 8;
const GREETING_DELAYS: Record<string, number> = { fips: 0.6, santa: 1.8 };
/** When two greetings would cover each other, the second one waits until the first has gone. */
const GREETING_HANDOVER_SECONDS = 4.6;
/** Rough height of a two-line bubble, to tell whether two bubbles would overlap. */
const BUBBLE_ESTIMATED_HEIGHT = 70;

const MEMBERS = new Map<CastId, CastMember>(CAST.map((member) => [member.id, member]));

function memberOf(id: CastId): CastMember {
  const member = MEMBERS.get(id);
  if (!member) {
    throw new Error(`Unknown cast member "${id}".`);
  }
  return member;
}

/** Reads where the doors and the snow are on screen, relative to the figure layer. */
function measure(layer: HTMLElement, grid: HTMLElement): Measurements | null {
  const layerRect = layer.getBoundingClientRect();
  const tiles = Array.from(grid.children).map((tile) => tile.getBoundingClientRect());
  const firstTile = tiles[0];
  const lastTile = tiles[tiles.length - 1];
  if (!firstTile || !lastTile || layerRect.width === 0) {
    return null;
  }

  // The first four doors form the top row: nobody sits there, the heading stays free.
  const doorSpots: Spot[] = tiles.slice(4).map((tile) => ({
    x: tile.left - layerRect.left + tile.width / 2,
    feetY: tile.top - layerRect.top + DOOR_SEAT_OFFSET,
  }));

  const gridBottom = lastTile.bottom - layerRect.top;
  const snowY = gridBottom + (layerRect.height - gridBottom) * SNOW_DEPTH;
  const snowSpots: Spot[] = SNOW_POSITIONS.map((share) => ({ x: layerRect.width * share, feetY: snowY }));

  return {
    stage: { doorSpots, snowSpots, santaSpot: { x: layerRect.width / 2, feetY: snowY } },
    doorWidth: firstTile.width,
    layerWidth: layerRect.width,
  };
}

/** Everyone from the adventure on the calendar: they wave, chat and answer when tapped. */
export function FinaleCast({ recipientName, giftLocation, gridRef }: FinaleCastProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [measurements, setMeasurements] = useState<Measurements | null>(null);
  // A new seed every time the calendar is shown: new places, new activities.
  const [seed] = useState(() => Math.floor(Math.random() * 2_000_000_000) + 1);
  const [speaker, setSpeaker] = useState<CastId | null>(null);
  const [taps, setTaps] = useState<Partial<Record<CastId, number>>>({});

  useLayoutEffect(() => {
    const layer = layerRef.current;
    const grid = gridRef.current;
    if (!layer || !grid) {
      return undefined;
    }
    const update = () => setMeasurements(measure(layer, grid));
    update();
    if (typeof ResizeObserver === 'undefined') {
      return undefined;
    }
    const observer = new ResizeObserver(update);
    observer.observe(layer);
    return () => observer.disconnect();
  }, [gridRef]);

  // The sayings are drawn with their own generator, so they do not change when the screen is resized.
  const scripts = useMemo(() => chooseScripts(seededRandom(seed + 1)), [seed]);
  const placements = useMemo(
    () => (measurements ? arrangeCast(measurements.stage, seededRandom(seed)) : []),
    [measurements, seed],
  );

  if (!measurements) {
    return <div ref={layerRef} className="finale-cast" />;
  }

  const scale = measurements.doorWidth;
  const figures = placements.map((placement) => {
    const member = memberOf(placement.id);
    const width = Math.round(member.size * scale);
    const height = Math.round(width * FIGURE_ASPECT);
    const left = Math.round(placement.spot.x - width / 2);
    const top = Math.round(placement.spot.feetY - height + height * FEET_FROM_BOTTOM);
    return { member, activity: placement.activity, width, height, left, top, centerX: placement.spot.x };
  });

  const tap = (id: CastId) => {
    setSpeaker(id);
    setTaps((previous) => ({ ...previous, [id]: (previous[id] ?? 0) + 1 }));
  };

  const bubbleWidth = Math.min(BUBBLE_MAX_WIDTH, measurements.layerWidth - 2 * BUBBLE_MARGIN);
  const bubbleLeftFor = (centerX: number) => {
    const maxLeft = measurements.layerWidth - bubbleWidth - BUBBLE_MARGIN;
    return Math.min(maxLeft, Math.max(BUBBLE_MARGIN, centerX - bubbleWidth / 2));
  };

  const greeterFigures = GREETERS.map((id) => figures.find((figure) => figure.member.id === id));
  const [firstGreeter, secondGreeter] = greeterFigures;
  const greetingsOverlap =
    firstGreeter !== undefined &&
    secondGreeter !== undefined &&
    Math.abs(bubbleLeftFor(firstGreeter.centerX) - bubbleLeftFor(secondGreeter.centerX)) < bubbleWidth &&
    Math.abs(firstGreeter.top - secondGreeter.top) < BUBBLE_ESTIMATED_HEIGHT;

  const bubbles: Bubble[] =
    speaker === null
      ? GREETERS.map((id, index) => {
          const member = memberOf(id);
          const delay = greetingsOverlap && index > 0 ? GREETING_HANDOVER_SECONDS : (GREETING_DELAYS[id] ?? 0);
          return {
            key: `greeting-${id}`,
            speaker: member,
            text: fillName(scripts[id].greeting ?? '', recipientName),
            delay,
            brief: greetingsOverlap && index === 0,
          };
        })
      : [
          {
            key: `${speaker}-${taps[speaker] ?? 0}`,
            speaker: memberOf(speaker),
            text: fillName(lineForTap(speaker, scripts[speaker], taps[speaker] ?? 1, giftLocation), recipientName),
            delay: 0,
            brief: false,
          },
        ];

  return (
    <div ref={layerRef} className="finale-cast">
      {figures.map((figure) => (
        <button
          key={figure.member.id}
          type="button"
          className={`finale-cast__figure finale-cast__figure--${figure.member.id}`}
          style={{ left: figure.left, top: figure.top, width: figure.width, height: figure.height }}
          aria-label={`${figure.member.name} ${ACTIVITY_LABELS[figure.activity]}. Antippen zum Reden.`}
          onClick={() => tap(figure.member.id)}
        >
          <CastFigure look={figure.member.look} activity={figure.activity} width={figure.width} />
        </button>
      ))}
      <div aria-live="polite">
        {bubbles.map((bubble) => {
          const figure = figures.find((candidate) => candidate.member.id === bubble.speaker.id);
          if (!figure) {
            return null;
          }
          const left = bubbleLeftFor(figure.centerX);
          const tailX = Math.min(bubbleWidth - 18, Math.max(6, figure.centerX - left - 6));
          const style: CSSProperties = {
            left,
            top: figure.top - 4,
            width: bubbleWidth,
            animationDelay: `${bubble.delay}s`,
          };
          return (
            <div
              key={bubble.key}
              className={`finale-cast__bubble ${bubble.brief ? 'finale-cast__bubble--brief' : ''}`}
              style={style}
            >
              <span className="finale-cast__tail" style={{ left: tailX }} />
              <span className="finale-cast__speaker">{bubble.speaker.name}</span>
              <span className="finale-cast__text">{bubble.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

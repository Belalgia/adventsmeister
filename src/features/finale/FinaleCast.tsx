import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { CastFigure, FEET_FROM_BOTTOM, FIGURE_ASPECT } from './CastFigure.tsx';
import {
  arrangeCast,
  CAST,
  chooseScripts,
  fillName,
  greetingRound,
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
/** The first greeting pops up shortly after the calendar appears. */
const FIRST_GREETING_DELAY_SECONDS = 0.8;
/** How long each greeting of the round stays before the next figure speaks. */
const GREETING_STEP_MS = 3600;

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
  const [greetingStep, setGreetingStep] = useState(0);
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

  const round = useMemo(() => greetingRound(placements, scripts, seededRandom(seed + 2)), [placements, scripts, seed]);

  // The greeting round runs until the last greeting (Santa's), which stays. A tap ends the round.
  const roundRunning = speaker === null && greetingStep < round.length - 1;
  useEffect(() => {
    if (!roundRunning) {
      return undefined;
    }
    const firstDelay = greetingStep === 0 ? FIRST_GREETING_DELAY_SECONDS * 1000 : 0;
    const timer = window.setTimeout(() => setGreetingStep((step) => step + 1), firstDelay + GREETING_STEP_MS);
    return () => window.clearTimeout(timer);
  }, [roundRunning, greetingStep]);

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

  const greeting = round[greetingStep];
  let bubble: Bubble | null = null;
  if (speaker !== null) {
    bubble = {
      key: `${speaker}-${taps[speaker] ?? 0}`,
      speaker: memberOf(speaker),
      text: fillName(lineForTap(speaker, scripts[speaker], taps[speaker] ?? 1, giftLocation), recipientName),
      delay: 0,
    };
  } else if (greeting) {
    bubble = {
      key: `greeting-${greetingStep}`,
      speaker: memberOf(greeting.id),
      text: fillName(greeting.text, recipientName),
      delay: greetingStep === 0 ? FIRST_GREETING_DELAY_SECONDS : 0,
    };
  }
  const bubbles = bubble ? [bubble] : [];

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
            <div key={bubble.key} className="finale-cast__bubble" style={style}>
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

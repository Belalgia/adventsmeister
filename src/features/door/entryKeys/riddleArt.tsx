import { layoutCookiePlate } from './riddleArtLayout.ts';

/**
 * Drawings made for single riddles (cookie plate, candle illusion, matchsticks, cube net).
 * All on a 100 × 100 canvas unless noted.
 */

const GINGER = '#B86B32';
const ICING = '#F7F9FC';

function Heart({ size }: { size: number }) {
  const s = size / 10;
  return (
    <g>
      <path
        d={`M0 ${3 * s} C${-6 * s} ${-2 * s} ${-3 * s} ${-6 * s} 0 ${-3 * s} C${3 * s} ${-6 * s} ${6 * s} ${-2 * s} 0 ${3 * s} Z`}
        fill={GINGER}
        stroke="#8A4A1E"
        strokeWidth="0.4"
      />
      <path
        d={`M0 ${1.8 * s} C${-4.2 * s} ${-1.6 * s} ${-2.2 * s} ${-4.4 * s} 0 ${-2.2 * s} C${2.2 * s} ${-4.4 * s} ${4.2 * s} ${-1.6 * s} 0 ${1.8 * s} Z`}
        fill="none"
        stroke={ICING}
        strokeWidth="0.45"
        strokeDasharray="0.9 0.7"
      />
    </g>
  );
}

function CookieStar({ size }: { size: number }) {
  const points = Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 === 0 ? size / 2 : size / 4.4;
    const angle = -Math.PI / 2 + (index * Math.PI) / 5;
    return `${(radius * Math.cos(angle)).toFixed(2)},${(radius * Math.sin(angle)).toFixed(2)}`;
  });
  return <polygon points={points.join(' ')} fill="#D9A55B" stroke="#A8762F" strokeWidth="0.4" />;
}

function RoundCookie({ size }: { size: number }) {
  return (
    <g>
      <circle r={size / 2.2} fill="#C98B4B" stroke="#8A4A1E" strokeWidth="0.4" />
      <circle r={size / 4} fill="#7A2E22" />
    </g>
  );
}

function TreeCookie({ size }: { size: number }) {
  const h = size / 2;
  return <path d={`M0 ${-h} L${h * 0.8} ${h} L${-h * 0.8} ${h} Z`} fill="#4F8A4A" stroke="#2F5A2C" strokeWidth="0.4" />;
}

/** A plate full of cookies, laid out by layoutCookiePlate. */
export function CookiePlate({ hearts, others, seed }: { hearts: number; others: number; seed: number }) {
  const kinds = [CookieStar, RoundCookie, TreeCookie];
  return (
    <g>
      <circle cx="50" cy="50" r="48" fill="#F3EEE4" stroke="#C9B99A" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#E2D6BE" strokeWidth="0.8" />
      {layoutCookiePlate(hearts, others, seed).map((cookie, index) => {
        const Cookie = cookie.isHeart ? Heart : (kinds[index % kinds.length] ?? RoundCookie);
        return (
          <g key={index} transform={`translate(${cookie.x.toFixed(1)} ${cookie.y.toFixed(1)}) rotate(${cookie.rotation})`}>
            <Cookie size={9} />
          </g>
        );
      })}
    </g>
  );
}

function SimpleCandle({ x, height, color }: { x: number; height: number; color: string }) {
  const base = 86;
  return (
    <g>
      <rect x={x - 4} y={base - height} width="8" height={height} rx="1" fill={color} />
      <line x1={x} y1={base - height} x2={x} y2={base - height - 3} stroke="#1B1B1B" strokeWidth="0.8" />
      <path
        d={`M${x} ${base - height - 11} C${x + 3.5} ${base - height - 6} ${x + 3} ${base - height - 3} ${x} ${base - height - 2.5} C${x - 3} ${base - height - 3} ${x - 3.5} ${base - height - 6} ${x} ${base - height - 11} Z`}
        fill="#F2C14E"
      />
    </g>
  );
}

/** Left: a candle among tall ones. Right: the same candle among small ones. */
export function CandleIllusion() {
  return (
    <g>
      <rect x="0" y="86" width="100" height="4" fill="#7A4A2A" />
      <SimpleCandle x={10} height={60} color="#A8262B" />
      <SimpleCandle x={25} height={30} color="#E2B04A" />
      <SimpleCandle x={40} height={60} color="#A8262B" />
      <SimpleCandle x={60} height={12} color="#1E5A43" />
      <SimpleCandle x={75} height={30} color="#E2B04A" />
      <SimpleCandle x={90} height={12} color="#1E5A43" />
      <text x="25" y="97" textAnchor="middle" fontSize="6" fill="#3A1E12" fontFamily="Georgia, serif">
        A
      </text>
      <text x="75" y="97" textAnchor="middle" fontSize="6" fill="#3A1E12" fontFamily="Georgia, serif">
        B
      </text>
    </g>
  );
}

/** Seven segments per digit: a top, b top right, c bottom right, d bottom, e bottom left, f top left, g middle. */
const SEGMENTS: Record<string, string> = {
  '0': 'abcdef',
  '1': 'bc',
  '2': 'abged',
  '3': 'abgcd',
  '4': 'fgbc',
  '5': 'afgcd',
  '6': 'afgedc',
  '7': 'abc',
  '8': 'abcdefg',
  '9': 'abcdfg',
};

const SEGMENT_LINES: Record<string, [number, number, number, number]> = {
  a: [1, 0, 9, 0],
  b: [10, 1, 10, 9],
  c: [10, 11, 10, 19],
  d: [1, 20, 9, 20],
  e: [0, 11, 0, 19],
  f: [0, 1, 0, 9],
  g: [1, 10, 9, 10],
};

function Match({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  // The red head sits on the end the match "points" to: right for horizontal, bottom for vertical.
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#E8C48A" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx={x2} cy={y2} r="1.3" fill="#A8262B" />
    </g>
  );
}

/** Lays out an equation of matchsticks; the canvas grows with the number of characters. */
export function Matchsticks({ equation }: { equation: string }) {
  const advance = 16;
  return (
    <g>
      {[...equation].map((character, index) => {
        const offset = 3 + index * advance;
        let lines: [number, number, number, number][] = [];
        if (character in SEGMENTS) {
          lines = [...(SEGMENTS[character] ?? '')].map((segment) => SEGMENT_LINES[segment] ?? [0, 0, 0, 0]);
        } else if (character === '+') {
          lines = [
            [1, 10, 9, 10],
            [5, 6, 5, 14],
          ];
        } else if (character === '-') {
          lines = [[1, 10, 9, 10]];
        } else if (character === '=') {
          lines = [
            [1, 8, 9, 8],
            [1, 12, 9, 12],
          ];
        }
        return (
          <g key={index} transform={`translate(${offset} 4)`}>
            {lines.map(([x1, y1, x2, y2], lineIndex) => (
              <Match key={lineIndex} x1={x1} y1={y1} x2={x2} y2={y2} />
            ))}
          </g>
        );
      })}
    </g>
  );
}

/** The unfolded cube: one row of four faces with one face above and one below the second. */
export function CubeNet({ faces }: { faces: readonly string[] }) {
  const size = 22;
  const cells: [column: number, row: number][] = [
    [1, 0],
    [0, 1],
    [1, 1],
    [2, 1],
    [3, 1],
    [1, 2],
  ];
  return (
    <g transform="translate(6 17)">
      {cells.map(([column, row], index) => (
        <g key={index} transform={`translate(${column * size} ${row * size})`}>
          <rect width={size} height={size} fill="#FFFAF0" stroke="#3A1E12" strokeWidth="0.8" />
          <text x={size / 2} y={size / 2 + 1} textAnchor="middle" dominantBaseline="central" fontSize="12">
            {faces[index]}
          </text>
        </g>
      ))}
    </g>
  );
}

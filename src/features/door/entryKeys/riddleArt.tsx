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

/** The triangle tree: 12 triangles hide in it (two lines from the top, one across). */
export function TriangleTree() {
  return (
    <g stroke="#123A2B" strokeWidth="1.4" strokeLinejoin="round">
      <rect x="44" y="80" width="12" height="12" fill="#7A4A2A" stroke="none" />
      <polygon points="50,8 10,80 90,80" fill="#1E5A43" />
      <line x1="50" y1="8" x2="37" y2="80" stroke="#E2B04A" />
      <line x1="50" y1="8" x2="63" y2="80" stroke="#E2B04A" />
      <line x1="26.7" y1="50" x2="73.3" y2="50" stroke="#E2B04A" />
      <polygon points="50,8 10,80 90,80" fill="none" stroke="#E2B04A" />
    </g>
  );
}

/** Lamps in a row on a wire, lit ones glow. No numbers: reading them is the riddle. */
export function LampChain({ lamps }: { lamps: string }) {
  const count = lamps.length;
  const spacing = 92 / count;
  return (
    <g>
      <path d={`M2 30 Q50 42 98 30`} stroke="#2F5A2C" strokeWidth="1.2" fill="none" />
      {[...lamps].map((state, index) => {
        const x = 4 + spacing * (index + 0.5);
        const lit = state === '1';
        return (
          <g key={index}>
            <rect x={x - 2} y="33" width="4" height="4" fill="#3A3A3A" />
            {lit ? <circle cx={x} cy="44" r="8" fill="#F2C14E" opacity="0.35" /> : null}
            <ellipse cx={x} cy="44" rx="3.6" ry="6" fill={lit ? '#F2C14E' : '#5C6470'} stroke={lit ? '#FFE7A3' : '#3D434C'} strokeWidth="0.8" />
          </g>
        );
      })}
    </g>
  );
}

/** A labelled grid (columns A, B, C …, rows 1, 2, 3 …) with a star on the start field. */
export function ArrowGrid({ size, start }: { size: number; start: { row: number; column: number } }) {
  const cell = 84 / size;
  const origin = 12;
  return (
    <g fontFamily="Georgia, serif" fontSize="6" fill="#3A1E12">
      {Array.from({ length: size }, (_, index) => (
        <g key={index}>
          <text x={origin + cell * (index + 0.5)} y="8" textAnchor="middle">
            {String.fromCharCode(65 + index)}
          </text>
          <text x="6" y={origin + cell * (index + 0.5) + 2} textAnchor="middle">
            {index + 1}
          </text>
        </g>
      ))}
      {Array.from({ length: size * size }, (_, index) => {
        const row = Math.floor(index / size);
        const column = index % size;
        return (
          <rect
            key={index}
            x={origin + column * cell}
            y={origin + row * cell}
            width={cell}
            height={cell}
            fill="#FFFAF0"
            stroke="#3A1E12"
            strokeWidth="0.5"
          />
        );
      })}
      <text
        x={origin + cell * (start.column + 0.5)}
        y={origin + cell * (start.row + 0.5)}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={cell * 0.7}
      >
        ⭐
      </text>
    </g>
  );
}

/** Smaller symbols when many share one pan, so they never spill over its edge. */
function panFontSize(symbols: string): number {
  const count = [...new Intl.Segmenter().segment(symbols)].length;
  return Math.min(8, 30 / Math.max(count, 1));
}

/** Balanced scales stacked from top to bottom, with symbols on both pans. */
export function Balances({ scales }: { scales: readonly (readonly [string, string])[] }) {
  const height = 100 / scales.length;
  return (
    <g>
      {scales.map(([left, right], index) => {
        const top = index * height;
        const beamY = top + height * 0.38;
        const panY = top + height * 0.62;
        return (
          <g key={index}>
            <polygon points={`50,${beamY} 44,${top + height * 0.92} 56,${top + height * 0.92}`} fill="#7A4A2A" />
            <line x1="12" y1={beamY} x2="88" y2={beamY} stroke="#7A4A2A" strokeWidth="2" strokeLinecap="round" />
            <line x1="25" y1={beamY} x2="25" y2={panY} stroke="#7A4A2A" strokeWidth="0.8" />
            <line x1="75" y1={beamY} x2="75" y2={panY} stroke="#7A4A2A" strokeWidth="0.8" />
            <path d={`M8 ${panY} Q25 ${panY + 7} 42 ${panY} Z`} fill="#E2B04A" />
            <path d={`M58 ${panY} Q75 ${panY + 7} 92 ${panY} Z`} fill="#E2B04A" />
            <text x="25" y={panY - 3} textAnchor="middle" fontSize={panFontSize(left)}>
              {left}
            </text>
            <text x="75" y={panY - 3} textAnchor="middle" fontSize={panFontSize(right)}>
              {right}
            </text>
          </g>
        );
      })}
    </g>
  );
}

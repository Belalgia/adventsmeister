import type { ReactNode } from 'react';
import type { SnowmanLook } from '../../domain/types.ts';

/**
 * Small Christmas drawings, all on a 100 × 100 canvas, shared by riddles and games
 * (close-up riddle, zoom-out game, shadow riddle). Hand-drawn SVG: no image files, no licences.
 */

const COLORS = {
  red: '#A8262B',
  darkRed: '#7E1C20',
  pine: '#1E5A43',
  darkPine: '#123A2B',
  gold: '#E2B04A',
  cream: '#EFE3C8',
  white: '#F7F9FC',
  snowShade: '#B0C0D8',
  brown: '#7A4A2A',
  coal: '#1B1B1B',
  carrot: '#E07A2E',
  flame: '#F2C14E',
};

export function CandyCane() {
  const path = 'M62 96 L62 34 A16 16 0 0 0 30 34 L30 44';
  return (
    <g fill="none" strokeLinecap="round">
      <path d={path} stroke={COLORS.white} strokeWidth="13" />
      <path d={path} stroke={COLORS.red} strokeWidth="13" strokeDasharray="6 7" strokeLinecap="butt" />
      <path d={path} stroke={COLORS.snowShade} strokeWidth="13" strokeOpacity="0.25" strokeDasharray="0 13 200" />
    </g>
  );
}

const DEFAULT_SNOWMAN: SnowmanLook = { hat: 'top', broom: 'right', armsUp: false };

/** A snowman; with `silhouette` everything is drawn in one dark colour, like a shadow. */
export function Snowman({ look = DEFAULT_SNOWMAN, silhouette = false }: { look?: SnowmanLook; silhouette?: boolean }) {
  const ink = (color: string) => (silhouette ? COLORS.coal : color);
  const armY = look.armsUp ? 32 : 58;
  const broomX = look.broom === 'left' ? 22 : 78;
  return (
    <g>
      {look.broom !== 'none' ? (
        <g>
          <line x1={broomX} y1="30" x2={broomX} y2="92" stroke={ink(COLORS.brown)} strokeWidth="3" />
          <path d={`M${broomX - 7} 24 L${broomX + 7} 24 L${broomX + 3} 36 L${broomX - 3} 36 Z`} fill={ink('#C9A25A')} />
        </g>
      ) : null}
      <line x1="38" y1="50" x2="20" y2={armY} stroke={ink(COLORS.brown)} strokeWidth="2.5" />
      <line x1="62" y1="50" x2="80" y2={armY} stroke={ink(COLORS.brown)} strokeWidth="2.5" />
      <circle cx="50" cy="76" r="18" fill={ink(COLORS.white)} stroke={ink(COLORS.snowShade)} strokeWidth="1.5" />
      <circle cx="50" cy="50" r="13" fill={ink(COLORS.white)} stroke={ink(COLORS.snowShade)} strokeWidth="1.5" />
      <circle cx="50" cy="30" r="10" fill={ink(COLORS.white)} stroke={ink(COLORS.snowShade)} strokeWidth="1.5" />
      {look.hat === 'top' ? (
        <g fill={ink(COLORS.coal)}>
          <rect x="38" y="20" width="24" height="3" />
          <rect x="42" y="6" width="16" height="15" />
        </g>
      ) : (
        <g>
          <path d="M40 23 Q50 4 60 23 Z" fill={ink(COLORS.red)} />
          <circle cx="50" cy="8" r="4" fill={ink(COLORS.white)} />
        </g>
      )}
      {silhouette ? null : (
        <g>
          <circle cx="46" cy="28" r="1.4" fill={COLORS.coal} />
          <circle cx="54" cy="28" r="1.4" fill={COLORS.coal} />
          <path d="M50 31 L60 33 L50 34 Z" fill={COLORS.carrot} />
          <circle cx="50" cy="46" r="1.5" fill={COLORS.coal} />
          <circle cx="50" cy="53" r="1.5" fill={COLORS.coal} />
        </g>
      )}
    </g>
  );
}

export function Bell() {
  return (
    <g>
      <path d="M50 14 C33 14 30 34 29 52 C28 64 22 70 18 74 L82 74 C78 70 72 64 71 52 C70 34 67 14 50 14 Z" fill={COLORS.gold} stroke="#B8862E" strokeWidth="2" />
      <rect x="44" y="8" width="12" height="8" rx="3" fill="#B8862E" />
      <circle cx="50" cy="80" r="7" fill="#B8862E" />
      <path d="M36 40 Q38 26 46 22" stroke="#F8DC95" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M24 72 L76 72" stroke={COLORS.red} strokeWidth="4" />
    </g>
  );
}

export function Candle() {
  return (
    <g>
      <rect x="38" y="38" width="24" height="54" rx="3" fill={COLORS.red} />
      <rect x="42" y="38" width="5" height="54" fill="#C94A4E" />
      <path d="M38 40 Q44 46 46 40 Q50 50 54 40 Q58 46 62 40 L62 38 L38 38 Z" fill={COLORS.white} />
      <line x1="50" y1="38" x2="50" y2="30" stroke={COLORS.coal} strokeWidth="1.5" />
      <path d="M50 8 C58 18 58 26 50 31 C42 26 42 18 50 8 Z" fill={COLORS.flame} />
      <path d="M50 16 C54 22 54 26 50 29 C46 26 46 22 50 16 Z" fill="#FFF4C8" />
    </g>
  );
}

export function Present() {
  return (
    <g>
      <rect x="18" y="40" width="64" height="50" fill={COLORS.red} />
      <rect x="14" y="30" width="72" height="14" fill={COLORS.darkRed} />
      <rect x="44" y="30" width="12" height="60" fill={COLORS.gold} />
      <path d="M50 30 C36 12 24 22 36 30 Z" fill={COLORS.gold} stroke="#B8862E" strokeWidth="1.5" />
      <path d="M50 30 C64 12 76 22 64 30 Z" fill={COLORS.gold} stroke="#B8862E" strokeWidth="1.5" />
      <circle cx="50" cy="30" r="4" fill="#B8862E" />
    </g>
  );
}

function StarShape({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  const points = Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 === 0 ? r : r * 0.45;
    const angle = -Math.PI / 2 + (index * Math.PI) / 5;
    return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
  });
  return <polygon points={points.join(' ')} fill={fill} stroke="#B8862E" strokeWidth="1.5" strokeLinejoin="round" />;
}

export function Tree() {
  return (
    <g>
      <rect x="44" y="80" width="12" height="14" fill={COLORS.brown} />
      <path d="M50 16 L22 52 L36 52 L16 82 L84 82 L64 52 L78 52 Z" fill={COLORS.pine} />
      <circle cx="40" cy="62" r="3.5" fill={COLORS.red} />
      <circle cx="60" cy="70" r="3.5" fill={COLORS.gold} />
      <circle cx="54" cy="44" r="3" fill={COLORS.red} />
      <circle cx="32" cy="76" r="3" fill={COLORS.gold} />
      <StarShape cx={50} cy={14} r={9} fill={COLORS.gold} />
    </g>
  );
}

export function Star() {
  return <StarShape cx={50} cy={54} r={40} fill={COLORS.gold} />;
}

export function SantaHat() {
  return (
    <g>
      <path d="M20 74 C26 40 52 18 74 26 C84 30 86 44 82 52 C76 40 66 38 62 44 C58 54 70 66 78 74 Z" fill={COLORS.red} />
      <rect x="14" y="70" width="72" height="16" rx="8" fill={COLORS.white} stroke={COLORS.snowShade} strokeWidth="1.5" />
      <circle cx="82" cy="56" r="9" fill={COLORS.white} stroke={COLORS.snowShade} strokeWidth="1.5" />
    </g>
  );
}

export function Gingerbread() {
  return (
    <g>
      <path
        d="M50 8 A13 13 0 0 1 60 30 L80 34 A6 6 0 0 1 78 46 L62 44 L64 64 L76 86 A6 6 0 0 1 66 92 L50 72 L34 92 A6 6 0 0 1 24 86 L36 64 L38 44 L22 46 A6 6 0 0 1 20 34 L40 30 A13 13 0 0 1 50 8 Z"
        fill="#B86B32"
      />
      <circle cx="45" cy="19" r="1.8" fill={COLORS.white} />
      <circle cx="55" cy="19" r="1.8" fill={COLORS.white} />
      <path d="M44 25 Q50 30 56 25" stroke={COLORS.white} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="42" r="2.4" fill={COLORS.red} />
      <circle cx="50" cy="52" r="2.4" fill={COLORS.pine} />
      <path d="M24 40 L32 40 M68 40 L76 40" stroke={COLORS.white} strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

/** An SVG canvas for the drawings. `viewBox` can cut out a detail (close-up riddle). */
export function ArtCanvas({
  children,
  viewBox = '0 0 100 100',
  label,
  className,
}: {
  children: ReactNode;
  viewBox?: string;
  label: string;
  className?: string;
}) {
  return (
    <svg viewBox={viewBox} className={className} role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}

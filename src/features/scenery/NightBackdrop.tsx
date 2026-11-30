import { useMemo } from 'react';
import { createRandom } from '../../core/random.ts';
import './NightBackdrop.css';

/**
 * Winter moon night behind the calendar (validated target design):
 * starry sky slightly tinted green, getting lighter towards the horizon, full moon top right with a halo,
 * snowy hills at the bottom with pine silhouettes that stand IN the snow.
 * Coordinates use the 390 × 844 reference viewport of the design.
 */

const WIDTH = 390;
const HEIGHT = 844;

interface Hill {
  baseY: number;
  amplitude: number;
  phase: number;
}

const BACK_HILL: Hill = { baseY: 792, amplitude: 18, phase: 0.4 };
const FRONT_HILL: Hill = { baseY: 812, amplitude: 14, phase: 2.1 };
const TREE_SINK = 8;
const PINES = [
  { x: 24, height: 70 },
  { x: 52, height: 48 },
  { x: 300, height: 40 },
  { x: 352, height: 64 },
  { x: 374, height: 44 },
];

function hillSurfaceY(hill: Hill, x: number): number {
  return hill.baseY - hill.amplitude * Math.sin(hill.phase + (x / WIDTH) * Math.PI * 1.3);
}

function hillPath(hill: Hill): string {
  const points: string[] = [`M0 ${HEIGHT}`];
  for (let x = 0; x <= WIDTH; x += 6) {
    points.push(`L${x} ${hillSurfaceY(hill, x).toFixed(1)}`);
  }
  points.push(`L${WIDTH} ${HEIGHT} Z`);
  return points.join(' ');
}

function pinePath(x: number, baseY: number, height: number): string {
  const width = height * 0.5;
  const parts: string[] = [];
  for (let level = 0; level < 3; level += 1) {
    const top = baseY - height + level * height * 0.28;
    const bottom = top + height * 0.45;
    const half = (width * (0.55 + level * 0.25)) / 2;
    parts.push(`M${x} ${top} L${x - half} ${bottom} L${x + half} ${bottom} Z`);
  }
  return parts.join(' ');
}

export function NightBackdrop() {
  const stars = useMemo(() => {
    const random = createRandom(11);
    return Array.from({ length: 90 }, () => ({
      x: random() * WIDTH,
      y: random() * HEIGHT * 0.8,
      radius: [0.6, 0.8, 1, 1.3][Math.floor(random() * 4)] ?? 1,
      opacity: 0.45 + random() * 0.45,
    }));
  }, []);

  return (
    <svg
      className="night-backdrop"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1a1c" />
          <stop offset="0.55" stopColor="#1a2e3a" />
          <stop offset="1" stopColor="#465c86" />
        </linearGradient>
        <radialGradient id="moon-halo">
          <stop offset="0" stopColor="#e6ecff" stopOpacity="0.45" />
          <stop offset="0.45" stopColor="#e6ecff" stopOpacity="0.15" />
          <stop offset="1" stopColor="#e6ecff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#sky)" />
      {stars.map((star, index) => (
        <circle key={index} cx={star.x} cy={star.y} r={star.radius} fill="#fff" opacity={star.opacity} />
      ))}
      <circle cx={326} cy={50} r={70} fill="url(#moon-halo)" />
      <circle cx={326} cy={50} r={22} fill="#f6f4e8" />
      <circle cx={318} cy={46} r={4.8} fill="#e2ded0" />
      <circle cx={333} cy={56} r={3.5} fill="#e2ded0" />
      <circle cx={327} cy={60} r={2.6} fill="#e2ded0" />
      {PINES.map((pine) => (
        <path
          key={pine.x}
          d={pinePath(pine.x, hillSurfaceY(BACK_HILL, pine.x) + TREE_SINK, pine.height)}
          fill="#08110f"
        />
      ))}
      <path d={hillPath(BACK_HILL)} fill="#b0c0d8" />
      <path d={hillPath(FRONT_HILL)} fill="#dee7f3" />
    </svg>
  );
}

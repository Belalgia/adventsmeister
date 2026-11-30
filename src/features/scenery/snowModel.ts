import type { RandomSource } from '../../core/random.ts';

/**
 * Snowflake model of the validated design: dots and star flakes, slight sway,
 * fading in during the first 15 % and out from 55 % of their fall.
 */

export interface Snowflake {
  x: number;
  phase: number;
  size: number;
  fallDistance: number;
  startY: number;
  sway: number;
  swayPhase: number;
  durationMs: number;
  rotation: number;
}

export interface SnowflakeFrame {
  x: number;
  y: number;
  alpha: number;
  rotation: number;
}

const SIZES = [2, 2.5, 3, 4, 7, 9];

export function createSnowflake(random: RandomSource, width: number): Snowflake {
  return {
    x: random() * width,
    phase: random(),
    size: SIZES[Math.floor(random() * SIZES.length)] ?? 3,
    fallDistance: 260 + random() * 360,
    startY: -20 + random() * 140,
    sway: 4 + random() * 10,
    swayPhase: random() * Math.PI * 2,
    durationMs: 4000 + random() * 4000,
    rotation: random() * Math.PI * 2,
  };
}

export function snowflakeAt(flake: Snowflake, timeMs: number): SnowflakeFrame {
  const progress = (flake.phase + timeMs / flake.durationMs) % 1;
  let alpha = 1;
  if (progress < 0.15) {
    alpha = progress / 0.15;
  } else if (progress > 0.55) {
    alpha = Math.max(0, 1 - (progress - 0.55) / 0.45);
  }
  return {
    x: flake.x + flake.sway * Math.sin(flake.swayPhase + progress * Math.PI * 2),
    y: flake.startY + progress * flake.fallDistance,
    alpha,
    rotation: flake.rotation + progress * 1.5,
  };
}

import type { JugCapacities } from './jugsLogic.ts';

export const JUGS_CAPACITIES: JugCapacities = { small: 3, large: 5 };
export const JUGS_TARGET = 4;

/** Both ways to 4 litres fit (6 and 8 steps, proven by test); wild trying does not. */
export const JUGS_MAX_STEPS = 8;

import { caesarShift } from '../../core/cipher/caesar.ts';
import type { CircuitLevel } from '../circuit/circuitLevel.ts';
import { and, not, or, sw } from '../circuit/circuitLogic.ts';
import type { JugCapacities } from '../jugs/jugsLogic.ts';
import type { SimonConfig } from '../simon/simonLogic.ts';

/**
 * The games of the door 24 adventure: harder versions of challenges from the calendar.
 * Every limit is proven fair by adventure.test.ts.
 */

/** Station 1: the slipped note. Shift 6, so turning right 6 times decodes it. */
export const ADVENTURE_CAESAR = {
  plaintext: 'WIR BRAUCHEN SECHS LITER PUNSCH',
  ciphertext: caesarShift('WIR BRAUCHEN SECHS LITER PUNSCH', 6),
  maxTurns: 8,
} as const;

/** Station 1: six litres with a 4 and a 9 litre jug. Needs 8 steps. */
export const ADVENTURE_JUGS: { capacities: JugCapacities; target: number; maxSteps: number } = {
  capacities: { small: 4, large: 9 },
  target: 6,
  maxSteps: 10,
};

/** Station 2: a shorter cave round as warm-up for the bridge. */
export const ADVENTURE_CAVE = { elves: 12, minPerColor: 4 } as const;

/** Station 2: five elves; the fastest crossing takes exactly 29 bridge minutes. */
export const ADVENTURE_BRIDGE = {
  times: [1, 3, 6, 8, 12],
  limit: 29,
  timeLimitMs: 4 * 60 * 1000,
} as const;

/** Station 3: a second switch box. Exactly one of 64 positions lights all lamps. */
export const ADVENTURE_CIRCUIT: CircuitLevel = {
  switches: ['A', 'B', 'C', 'D', 'E', 'F'],
  lamps: [
    { label: 'Laterne', icon: '🏮', expression: and(not(sw('A')), or(sw('B'), sw('C'))) },
    { label: 'Glocke', icon: '🔔', expression: and(or(sw('A'), sw('D')), not(and(sw('B'), sw('D')))) },
    { label: 'Stern', icon: '⭐', expression: or(and(sw('C'), not(sw('E'))), and(sw('B'), sw('E'))) },
    { label: 'Rentier', icon: '🦌', expression: and(sw('F'), or(sw('E'), not(sw('B')))) },
  ],
  maxTries: 3,
};

/** Station 3: Lights Out on 4×4. The start needs 5 presses. */
export const ADVENTURE_LIGHTS = {
  size: 4,
  startPresses: [2, 4, 11, 13, 6],
  maxMoves: 10,
} as const;

/** Station 3: longer bell sequences than behind door 2. */
export const ADVENTURE_SIMON: SimonConfig = { buttonCount: 4, startLength: 4, finalLength: 8 };

/** Station 4: five presents need 31 moves. */
export const ADVENTURE_HANOI = { discs: 5, maxMoves: 40 } as const;

/**
 * Station 4: 23 cookies, take 1 to 4. The same idea as behind door 12, but with steps of 5:
 * the first player wins by taking 2 (leaving 21 = 4·5 + 1).
 */
export const ADVENTURE_NIM = { start: 23, maxTake: 4 } as const;

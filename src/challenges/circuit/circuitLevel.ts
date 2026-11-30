import { and, not, or, sw, type Expression } from './circuitLogic.ts';

export interface CircuitLamp {
  label: string;
  icon: string;
  expression: Expression;
}

export interface CircuitLevel {
  switches: readonly string[];
  lamps: readonly CircuitLamp[];
  /** How often the power may be switched on. */
  maxTries: number;
}

/**
 * Door 19. Exactly one of the 64 switch positions lights all four lamps (proven by test).
 * It can only be found by reasoning from lamp to lamp: Stern fixes A and B, Kerze then fixes C and F,
 * Baum fixes D and E, and Glocke confirms.
 */
export const CIRCUIT_LEVEL: CircuitLevel = {
  switches: ['A', 'B', 'C', 'D', 'E', 'F'],
  lamps: [
    { label: 'Stern', icon: '⭐', expression: and(sw('A'), not(sw('B'))) },
    { label: 'Kerze', icon: '🕯️', expression: and(or(sw('B'), sw('C')), not(and(sw('A'), sw('F')))) },
    { label: 'Baum', icon: '🎄', expression: or(not(sw('C')), and(sw('D'), sw('E'))) },
    { label: 'Glocke', icon: '🔔', expression: or(and(sw('E'), not(sw('F'))), and(sw('B'), sw('D'))) },
  ],
  maxTries: 3,
};

import { and, not, or, sw, type Expression } from './circuitLogic.ts';

export const CIRCUIT_SWITCHES: readonly string[] = ['A', 'B', 'C', 'D'];

export const CIRCUIT_LAMPS: readonly { label: string; expression: Expression }[] = [
  { label: 'Stern', expression: and(sw('A'), not(sw('B'))) },
  { label: 'Kerze', expression: or(sw('B'), sw('C')) },
  { label: 'Baum', expression: or(not(sw('C')), sw('D')) },
];

import type { CircuitLevel } from '../circuit/circuitLevel.ts';
import { and, not, or, sw } from '../circuit/circuitLogic.ts';
import type { JugCapacities } from '../jugs/jugsLogic.ts';
import type { SnowballCourse } from '../snowball/snowballLogic.ts';
import type { AssemblyLineLevel } from './games/assemblyLineLogic.ts';
import type { EscapeRoomLevel } from './games/escapeRoomLogic.ts';
import type { PackingLevel } from './games/packingLogic.ts';
import { encrypt } from './games/radioLogic.ts';
import type { RouteLevel } from './games/routeLogic.ts';
import type { SecretScriptLevel } from './games/secretScriptLogic.ts';

/**
 * The twelve games of the door 24 adventure, act by act.
 * Every limit is proven fair by adventure.test.ts.
 */

/* ---------- Act 1: Die Befreiung ---------- */

/** Griesgram's dungeon. Lit candles: red 3, green 1, gold 4, so the chest opens with 314. */
export const ADVENTURE_ESCAPE: EscapeRoomLevel = {
  candles: [
    { color: 'red', candles: '10110' },
    { color: 'green', candles: '0100' },
    { color: 'gold', candles: '111010' },
  ],
  note: 'Zähle nur, was leuchtet. Erst Rot, dann Grün, dann Gold.',
  maxWrongCodes: 2,
};

/** The cave under the ice castle: twelve elves, at least four of each hat colour. */
export const ADVENTURE_CAVE = { elves: 12, minPerColor: 4 } as const;

/* ---------- Act 2: Der Weg nach Hause ---------- */

/**
 * The signpost in the frost forest, in Griesgram's secret script. The sign pointing back says EISBURG
 * (the story tells where they came from); that gives 5 of the 12 letters of the message.
 * The other 7 follow from its words. 3 checks.
 */
export const ADVENTURE_SECRET_SCRIPT: SecretScriptLevel = {
  symbols: ['✦', '❄', '☾', '✿', '◆', '☀', '✧', '♣', '☃', '♥', '✶', '⚑', '☘', '♪', '⌘', '✚', '◇', '☂', '♠', '✪', '☁', '⚘', '✸', '◐', '✺', '♞'],
  knownWord: 'EISBURG',
  message: 'EISFLUSS HINTER DER EICHE',
  maxChecks: 3,
};

/** Five crossing the ice river; the fastest crossing takes exactly 29 bridge minutes. */
export const ADVENTURE_BRIDGE = {
  times: [1, 3, 6, 8, 12],
  limit: 29,
  timeLimitMs: 4 * 60 * 1000,
} as const;

/** Knorz's cookie duel: 23 cookies, take 1 to 4. Taking 2 first leaves 21 = 4 · 5 + 1. */
export const ADVENTURE_NIM = { start: 23, maxTake: 4 } as const;

/* ---------- Act 3: Die Werkstatt ---------- */

/** The workshop's switch box against the clock. Exactly one of 64 positions lights all lamps. */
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
export const ADVENTURE_CIRCUIT_TIME_MS = 4 * 60 * 1000;

/** The assembly line: 24 toys, the belt gets faster, 3 mistakes allowed. */
export const ADVENTURE_ASSEMBLY: AssemblyLineLevel = {
  toys: [
    { icon: '🧸', name: 'Teddy', box: 0 },
    { icon: '🚂', name: 'Eisenbahn', box: 1 },
    { icon: '⚽', name: 'Ball', box: 2 },
    { icon: '🪀', name: 'Jojo', box: 0 },
    { icon: '🎨', name: 'Malkasten', box: 1 },
    { icon: '🪁', name: 'Drachen', box: 2 },
  ],
  boxes: ['Rot', 'Grün', 'Gold'],
  count: 24,
  slowestMs: 3_000,
  fastestMs: 1_250,
  maxMistakes: 3,
};

/** Mulled wine for the reindeer drivers: six litres with a 4 and a 9 litre jug. Needs 8 steps. */
export const ADVENTURE_JUGS: { capacities: JugCapacities; target: number; maxSteps: number } = {
  capacities: { small: 4, large: 9 },
  target: 6,
  maxSteps: 10,
};

/* ---------- Act 4: Die letzte Reise ---------- */

/** The sled's hold, 5 × 4: six presents fill it without a gap (one known packing in adventure.test.ts). */
export const ADVENTURE_PACKING: PackingLevel = {
  rows: 4,
  columns: 5,
  presents: [
    { name: 'Rotes Paket', color: '#C8403F', shape: [[0, 0], [0, 1], [0, 2], [1, 1]] },
    { name: 'Goldene Kiste', color: '#E2B04A', shape: [[0, 0], [0, 1], [1, 0], [1, 1]] },
    { name: 'Grüner Karton', color: '#3F8A63', shape: [[0, 0], [1, 0], [2, 0], [2, 1]] },
    { name: 'Blaues Paket', color: '#4F6FB0', shape: [[0, 1], [1, 0], [1, 1], [1, 2]] },
    { name: 'Lila Päckchen', color: '#8A55A0', shape: [[0, 1], [1, 0], [1, 1]] },
    { name: 'Kleines Geschenk', color: '#EFE3C8', shape: [[0, 0]] },
  ],
  timeLimitMs: 3 * 60 * 1000,
};

/** The flight route. The quickest way takes 13 minutes; always flying to the nearest place takes 16. */
export const ADVENTURE_ROUTE: RouteLevel = {
  places: [
    { id: 'nordpol', name: 'Nordpol', x: 50, y: 10 },
    { id: 'eisberg', name: 'Eisberg', x: 18, y: 32 },
    { id: 'polarlicht', name: 'Polarlicht', x: 80, y: 30 },
    { id: 'wolkenburg', name: 'Wolkenburg', x: 46, y: 52 },
    { id: 'rentierweide', name: 'Rentierweide', x: 14, y: 70 },
    { id: 'tannenwald', name: 'Tannenwald', x: 82, y: 72 },
    { id: 'sternwarte', name: 'Sternwarte', x: 40, y: 88 },
    { id: 'zuhause', name: 'Dein Zuhause', x: 66, y: 106 },
  ],
  connections: [
    { from: 'nordpol', to: 'eisberg', minutes: 4 },
    { from: 'nordpol', to: 'polarlicht', minutes: 2 },
    { from: 'eisberg', to: 'rentierweide', minutes: 5 },
    { from: 'eisberg', to: 'wolkenburg', minutes: 3 },
    { from: 'polarlicht', to: 'wolkenburg', minutes: 6 },
    { from: 'polarlicht', to: 'tannenwald', minutes: 7 },
    { from: 'rentierweide', to: 'sternwarte', minutes: 4 },
    { from: 'wolkenburg', to: 'sternwarte', minutes: 2 },
    { from: 'wolkenburg', to: 'tannenwald', minutes: 3 },
    { from: 'tannenwald', to: 'zuhause', minutes: 4 },
    { from: 'sternwarte', to: 'zuhause', minutes: 6 },
    { from: 'rentierweide', to: 'zuhause', minutes: 9 },
  ],
  start: 'nordpol',
  goal: 'zuhause',
  maxTries: 2,
};

/** Griesgram's radio message, encrypted with the keyword printed on every radio of the workshop. */
export const ADVENTURE_RADIO = {
  keyword: 'STERN',
  ciphertext: encrypt('LADET MICH EIN', 'STERN'),
  maxTries: 3,
} as const;

/** The storm: eleven gaps between the clouds, faster than the snowball and without growing. */
export const ADVENTURE_STORM: SnowballCourse = {
  gates: [
    { at: 1.6, center: 0.5, width: 0.34 },
    { at: 2.8, center: 0.28, width: 0.33 },
    { at: 4, center: 0.66, width: 0.32 },
    { at: 5.1, center: 0.36, width: 0.31 },
    { at: 6.2, center: 0.72, width: 0.3 },
    { at: 7.3, center: 0.45, width: 0.29 },
    { at: 8.4, center: 0.22, width: 0.28 },
    { at: 9.5, center: 0.55, width: 0.28 },
    { at: 10.6, center: 0.8, width: 0.27 },
    { at: 11.7, center: 0.5, width: 0.27 },
    { at: 12.8, center: 0.3, width: 0.26 },
  ],
  speed: 1.25,
  lateralSpeed: 0.85,
  startRadius: 0.05,
  growth: 0,
  tries: 3,
};

import type { DoorDefinition } from '../domain/types.ts';
import { FINALE_ANSWERS, FINALE_COLUMNS, FINALE_ROWS, fragmentFor } from './finale.ts';

/**
 * The 24 doors. To exchange a riddle or a challenge, edit only this file:
 * - entryKey: the brain teaser on the door (kinds: text, choice, lamps, nonogram)
 * - challengeId: any id from src/challenges/registry.ts
 * - reward: the fragment label (rows Z1–Z12, columns S1–S11) or the padlock code for door 24
 *
 * Doors are identified by their number. Changing content never affects saved progress.
 */
export const DOORS: readonly DoorDefinition[] = [
  {
    number: 1,
    entryKey: { kind: 'text', title: 'Fibonacci', prompt: '1, 1, 2, 3, 5, 8, ?', acceptedAnswers: ['13'], inputMode: 'numeric' },
    challengeId: 'memory',
    reward: { kind: 'fragment', text: fragmentFor('Z4') },
  },
  {
    number: 2,
    entryKey: { kind: 'text', title: 'Gerade Zahlen', prompt: '2, 4, 6, 8, ?', acceptedAnswers: ['10'], inputMode: 'numeric' },
    challengeId: 'simon',
    reward: { kind: 'fragment', text: fragmentFor('S7') },
  },
  {
    number: 3,
    entryKey: { kind: 'text', title: 'Verdoppeln', prompt: '3, 6, 12, 24, ?', acceptedAnswers: ['48'], inputMode: 'numeric' },
    challengeId: 'lightsOut',
    reward: { kind: 'fragment', text: fragmentFor('Z9') },
  },
  {
    number: 4,
    entryKey: {
      kind: 'text',
      title: 'Binäre Suche',
      prompt: 'Wie viele Ja/Nein-Fragen brauchst du höchstens, um eine Zahl von 1 bis 16 zu finden, wenn du immer halbierst?',
      acceptedAnswers: ['4', 'vier'],
      inputMode: 'numeric',
    },
    challengeId: 'higherLower',
    reward: { kind: 'fragment', text: fragmentFor('S2') },
  },
  {
    number: 5,
    entryKey: { kind: 'text', title: 'Fangfrage', prompt: 'Wie viele Monate haben 28 Tage?', acceptedAnswers: ['12', 'zwölf', 'alle'], inputMode: 'numeric' },
    challengeId: 'mastermind',
    reward: { kind: 'fragment', text: fragmentFor('Z1') },
  },
  {
    number: 6,
    entryKey: { kind: 'text', title: 'Rückwärts', prompt: 'NEBEL rückwärts gelesen?', acceptedAnswers: ['LEBEN'], inputMode: 'text' },
    challengeId: 'nikolausHouse',
    reward: { kind: 'fragment', text: fragmentFor('S10') },
  },
  {
    number: 7,
    entryKey: { kind: 'text', title: 'Quadratzahlen', prompt: '1, 4, 9, 16, ?', acceptedAnswers: ['25'], inputMode: 'numeric' },
    challengeId: 'slidingPuzzle',
    reward: { kind: 'fragment', text: fragmentFor('Z12') },
  },
  {
    number: 8,
    entryKey: { kind: 'text', title: 'Buchstaben', prompt: 'A, C, E, G, ?', acceptedAnswers: ['I'], inputMode: 'text' },
    challengeId: 'wordGuess',
    reward: { kind: 'fragment', text: fragmentFor('S5') },
  },
  {
    number: 9,
    entryKey: { kind: 'text', title: 'Uhr', prompt: '22 Uhr + 5 Stunden = ? Uhr', acceptedAnswers: ['3', '03', '3 uhr'], inputMode: 'numeric' },
    challengeId: 'ticTacToe',
    reward: { kind: 'fragment', text: fragmentFor('Z6') },
  },
  {
    number: 10,
    entryKey: { kind: 'text', title: 'Römisch', prompt: 'XII + XII = ?', acceptedAnswers: ['24', 'XXIV'], inputMode: 'text' },
    challengeId: 'starFlash',
    reward: { kind: 'fragment', text: fragmentFor('S1') },
  },
  {
    number: 11,
    entryKey: {
      kind: 'lamps',
      title: 'Lichterkette',
      prompt: 'Jede Lampe hat einen Wert. Leuchtet sie, zählt ihr Wert mit. Welche Lampen musst du anmachen, damit die Kette 6 zeigt?',
      placeValues: [8, 4, 2, 1],
      target: 6,
    },
    challengeId: 'lightChain',
    reward: { kind: 'fragment', text: fragmentFor('Z3') },
  },
  {
    number: 12,
    entryKey: {
      kind: 'text',
      title: 'Fangfrage',
      prompt: '5 Kerzen brennen. 2 werden ausgepustet. Wie viele Kerzen bleiben am Ende übrig?',
      acceptedAnswers: ['2', 'zwei'],
      inputMode: 'numeric',
    },
    challengeId: 'nim',
    reward: { kind: 'fragment', text: fragmentFor('S8') },
  },
  {
    number: 13,
    entryKey: { kind: 'text', title: 'Zweierpotenzen', prompt: '1, 2, 4, 8, 16, ?', acceptedAnswers: ['32'], inputMode: 'numeric' },
    challengeId: 'hanoi',
    reward: { kind: 'fragment', text: fragmentFor('Z10') },
  },
  {
    number: 14,
    entryKey: {
      kind: 'text',
      title: 'Versteckte Zahl',
      prompt: 'Welche Zahl steckt im Wort WEIHNACHTSBAUM?',
      acceptedAnswers: ['8', 'acht'],
      inputMode: 'text',
    },
    challengeId: 'sokoban',
    reward: { kind: 'fragment', text: fragmentFor('S4') },
  },
  {
    number: 15,
    entryKey: { kind: 'text', title: 'Sortieren', prompt: '7 3 9 1 aufsteigend sortiert?', acceptedAnswers: ['1379', '1 3 7 9', '1,3,7,9'], inputMode: 'numeric' },
    challengeId: 'caveHats',
    reward: { kind: 'fragment', text: fragmentFor('Z7') },
  },
  {
    number: 16,
    entryKey: { kind: 'text', title: 'Primzahlen', prompt: '2, 3, 5, 7, 11, ?', acceptedAnswers: ['13'], inputMode: 'numeric' },
    challengeId: 'ballSort',
    reward: { kind: 'fragment', text: fragmentFor('S11') },
  },
  {
    number: 17,
    entryKey: {
      kind: 'text',
      title: 'Caesar +1',
      prompt: 'Jeder Buchstabe ist einen Schritt zu weit: TDIOFF',
      acceptedAnswers: ['SCHNEE'],
      inputMode: 'text',
    },
    challengeId: 'caesarWheel',
    reward: { kind: 'fragment', text: fragmentFor('Z2') },
  },
  {
    number: 18,
    entryKey: {
      kind: 'choice',
      title: 'Aussagenlogik',
      prompt: 'wahr UND NICHT falsch = ?',
      options: ['wahr', 'falsch'],
      correctOption: 'wahr',
    },
    challengeId: 'takuzu',
    reward: { kind: 'fragment', text: fragmentFor('S6') },
  },
  {
    number: 19,
    entryKey: { kind: 'text', title: 'Dreieckszahlen', prompt: '1, 3, 6, 10, ?', acceptedAnswers: ['15'], inputMode: 'numeric' },
    challengeId: 'circuit',
    reward: { kind: 'fragment', text: fragmentFor('Z11') },
  },
  {
    number: 20,
    entryKey: { kind: 'text', title: 'Quersumme', prompt: 'Quersumme von 2026?', acceptedAnswers: ['10'], inputMode: 'numeric' },
    challengeId: 'miniNonogram',
    reward: { kind: 'fragment', text: fragmentFor('S3') },
  },
  {
    number: 21,
    entryKey: {
      kind: 'text',
      title: 'Fangfrage',
      prompt: 'Schlitten und Glocke kosten zusammen 1,10 €. Der Schlitten kostet 1 € mehr als die Glocke. Wie viele Cent kostet die Glocke?',
      acceptedAnswers: ['5', '5 cent', '0,05', '0.05'],
      inputMode: 'numeric',
    },
    challengeId: 'jugs',
    reward: { kind: 'fragment', text: fragmentFor('Z5') },
  },
  {
    number: 22,
    entryKey: { kind: 'text', title: 'Kubikzahlen', prompt: '1, 8, 27, ?', acceptedAnswers: ['64'], inputMode: 'numeric' },
    challengeId: 'queens',
    reward: { kind: 'fragment', text: fragmentFor('S9') },
  },
  {
    number: 23,
    entryKey: {
      kind: 'text',
      title: 'Fangfrage',
      prompt: 'Die Schneedecke verdoppelt sich jeden Tag. Nach 24 Tagen ist die Wiese ganz bedeckt. An welchem Tag war sie halb bedeckt?',
      acceptedAnswers: ['23', 'tag 23', 'am 23'],
      inputMode: 'numeric',
    },
    challengeId: 'bridge',
    reward: { kind: 'fragment', text: fragmentFor('Z8') },
  },
  {
    number: 24,
    entryKey: {
      kind: 'nonogram',
      title: 'Das große Bild',
      prompt: 'Trage deine 23 Fragmente ein, male das Bild aus und schreibe, was es zeigt.',
      rowCount: FINALE_ROWS,
      columnCount: FINALE_COLUMNS,
      acceptedAnswers: FINALE_ANSWERS,
    },
    challengeId: 'lockCode',
    reward: { kind: 'padlockCode' },
  },
];

export function getDoor(number: number): DoorDefinition {
  const door = DOORS.find((candidate) => candidate.number === number);
  if (!door) {
    throw new Error(`Door ${number} does not exist.`);
  }
  return door;
}

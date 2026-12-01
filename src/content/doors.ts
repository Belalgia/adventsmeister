import type { DoorDefinition } from '../domain/types.ts';
import { FINALE_ANSWERS, FINALE_COLUMNS, FINALE_ROWS, fragments } from './finale.ts';

/**
 * The 24 doors. To exchange a riddle or a challenge, edit only this file:
 * - entryKey: the brain teaser on the door (kinds: text, choice, lamps, nonogram).
 *   No titles: the player finds out on her own what a riddle is about.
 * - challengeId: any id from src/challenges/registry.ts
 * - reward: the nonogram clues behind the door (rows Z1–Z20, columns S1–S20) or the padlock code for door 24.
 *   This mapping is FIXED: the player writes the clues down, so a door must always hand out the same ones,
 *   whatever riddle or game it holds. Easy doors give 1 clue, ★★★ and ★★★★ doors 2, doors 22 and 23 give 3.
 *
 * Doors are identified by their number. Changing content never affects saved progress.
 */
export const DOORS: readonly DoorDefinition[] = [
  {
    number: 1,
    entryKey: {
      kind: 'text',
      prompt: 'Ein Rentier hat 4 Beine. Wie viele Beine hat es, wenn man seinen Schwanz auch als Bein zählt?',
      acceptedAnswers: ['4', 'vier'],
      inputMode: 'numeric',
    },
    challengeId: 'snowCatch',
    reward: fragments('Z10'),
  },
  {
    number: 2,
    entryKey: {
      kind: 'text',
      prompt: '⭐ 🔔 ⭐ 🔔 🔔 ⭐ 🔔 🔔 🔔 … Wie geht es weiter? Die nächsten 5.',
      acceptedAnswers: ['⭐🔔🔔🔔🔔'],
      inputMode: 'text',
      symbols: ['⭐', '🔔', '🎄', '❄️'],
    },
    challengeId: 'simon',
    reward: fragments('S3'),
  },
  {
    number: 3,
    entryKey: {
      kind: 'text',
      prompt: 'Ganz nah dran. Was ist das?',
      // The upper bend of the candy cane, cut out of the 100 × 100 drawing.
      art: { kind: 'closeUp', art: 'candyCane', viewBox: '44 10 28 28' },
      acceptedAnswers: ['Zuckerstange', 'Zuckerstangen', 'Zuckerstock', 'Candy Cane', 'Candycane'],
      inputMode: 'text',
    },
    challengeId: 'zoomOut',
    reward: fragments('Z17'),
  },
  {
    number: 4,
    entryKey: {
      kind: 'choice',
      prompt: 'Wem gehört der Schatten?',
      art: { kind: 'snowman', look: { hat: 'top', broom: 'left', armsUp: false }, silhouette: true },
      options: ['A', 'B', 'C', 'D'],
      optionArt: [
        { kind: 'snowman', look: { hat: 'top', broom: 'right', armsUp: false }, silhouette: false },
        { kind: 'snowman', look: { hat: 'bobble', broom: 'left', armsUp: false }, silhouette: false },
        { kind: 'snowman', look: { hat: 'top', broom: 'left', armsUp: false }, silhouette: false },
        { kind: 'snowman', look: { hat: 'top', broom: 'left', armsUp: true }, silhouette: false },
      ],
      correctOption: 'C',
    },
    challengeId: 'treeNonogram',
    reward: fragments('S14'),
  },
  {
    number: 5,
    entryKey: {
      kind: 'text',
      prompt:
        'Ein Buch hat 1.000 Seiten. Jemand denkt sich eine davon aus. Du darfst nur Fragen stellen, die man mit Ja oder Nein beantwortet. Wie viele Fragen brauchst du höchstens, um die Seite sicher zu finden?',
      acceptedAnswers: ['10', 'zehn'],
      inputMode: 'numeric',
    },
    challengeId: 'mastermind',
    reward: fragments('Z5', 'S9'),
  },
  {
    number: 6,
    entryKey: {
      kind: 'text',
      prompt: 'So siehst du die Uhr im Spiegel. Wie spät ist es wirklich?',
      art: { kind: 'mirrorClock', hours: 7, minutes: 30 },
      acceptedAnswers: ['7:30', '7.30', '07:30', '07.30', '730', '19:30', '19.30', 'halb acht', '7 uhr 30', '7:30 uhr', '19:30 uhr'],
      inputMode: 'text',
    },
    challengeId: 'mirrorBeam',
    reward: fragments('Z13', 'S18'),
  },
  {
    number: 7,
    entryKey: {
      kind: 'choice',
      prompt: 'Was gehört nicht dazu?',
      options: ['Stollen', 'Spekulatius', 'Brezel', 'Lebkuchen'],
      correctOption: 'Brezel',
    },
    challengeId: 'soundStory',
    reward: fragments('Z2'),
  },
  {
    number: 8,
    entryKey: { kind: 'text', prompt: 'A, C, E, G, ?', acceptedAnswers: ['I'], inputMode: 'text' },
    challengeId: 'wordGuess',
    reward: fragments('S6'),
  },
  {
    number: 9,
    entryKey: { kind: 'text', prompt: '22 Uhr + 5 Stunden = ? Uhr', acceptedAnswers: ['3', '03', '3 uhr'], inputMode: 'numeric' },
    challengeId: 'ticTacToe',
    reward: fragments('Z19'),
  },
  {
    number: 10,
    entryKey: { kind: 'text', prompt: 'XII + XII = ?', acceptedAnswers: ['24', 'XXIV'], inputMode: 'text' },
    challengeId: 'starFlash',
    reward: fragments('S11'),
  },
  {
    number: 11,
    entryKey: {
      kind: 'lamps',
      prompt: 'Jede Lampe hat einen Wert. Leuchtet sie, zählt ihr Wert mit. Welche Lampen musst du anmachen, damit die Kette 6 zeigt?',
      placeValues: [8, 4, 2, 1],
      target: 6,
    },
    challengeId: 'lightChain',
    reward: fragments('Z8', 'S1'),
  },
  {
    number: 12,
    entryKey: {
      kind: 'text',
      prompt: '5 Kerzen brennen. 2 werden ausgepustet. Wie viele Kerzen bleiben am Ende übrig?',
      acceptedAnswers: ['2', 'zwei'],
      inputMode: 'numeric',
    },
    challengeId: 'nim',
    reward: fragments('Z15', 'S16'),
  },
  {
    number: 13,
    entryKey: { kind: 'text', prompt: '1, 2, 4, 8, 16, ?', acceptedAnswers: ['32'], inputMode: 'numeric' },
    challengeId: 'hanoi',
    reward: fragments('Z4', 'S7'),
  },
  {
    number: 14,
    entryKey: {
      kind: 'text',
      prompt: 'Welche Zahl steckt im Wort WEIHNACHTSBAUM?',
      acceptedAnswers: ['8', 'acht'],
      inputMode: 'text',
    },
    challengeId: 'sokoban',
    reward: fragments('Z11', 'S20'),
  },
  {
    number: 15,
    entryKey: { kind: 'text', prompt: '7 3 9 1 aufsteigend sortiert?', acceptedAnswers: ['1379', '1 3 7 9', '1,3,7,9'], inputMode: 'numeric' },
    challengeId: 'caveHats',
    reward: fragments('Z1', 'S13'),
  },
  {
    number: 16,
    entryKey: { kind: 'text', prompt: '23, 29, 31, 37, ?', acceptedAnswers: ['41'], inputMode: 'numeric' },
    challengeId: 'ballSort',
    reward: fragments('Z18', 'S4'),
  },
  {
    number: 17,
    entryKey: {
      kind: 'text',
      prompt: 'Das Wort geht hier einen Schritt zu weit: AJNUTUFSO',
      acceptedAnswers: ['ZIMTSTERN'],
      inputMode: 'text',
    },
    challengeId: 'caesarWheel',
    reward: fragments('Z7', 'S10'),
  },
  {
    number: 18,
    entryKey: {
      kind: 'choice',
      prompt: 'wahr UND NICHT falsch = ?',
      options: ['wahr', 'falsch'],
      correctOption: 'wahr',
    },
    challengeId: 'takuzu',
    reward: fragments('Z14', 'S2'),
  },
  {
    number: 19,
    entryKey: { kind: 'text', prompt: '1, 3, 6, 10, ?', acceptedAnswers: ['15'], inputMode: 'numeric' },
    challengeId: 'circuit',
    reward: fragments('Z9', 'S17'),
  },
  {
    number: 20,
    entryKey: { kind: 'text', prompt: 'Quersumme von 2026?', acceptedAnswers: ['10'], inputMode: 'numeric' },
    challengeId: 'miniNonogram',
    reward: fragments('Z20', 'S8'),
  },
  {
    number: 21,
    entryKey: {
      kind: 'text',
      prompt: 'Schlitten und Glocke kosten zusammen 1,10 €. Der Schlitten kostet 1 € mehr als die Glocke. Wie viele Cent kostet die Glocke?',
      acceptedAnswers: ['5', '5 cent', '0,05', '0.05'],
      inputMode: 'numeric',
    },
    challengeId: 'jugs',
    reward: fragments('Z6', 'S15'),
  },
  {
    number: 22,
    entryKey: { kind: 'text', prompt: '1, 8, 27, ?', acceptedAnswers: ['64'], inputMode: 'numeric' },
    challengeId: 'queens',
    reward: fragments('Z3', 'Z12', 'S5'),
  },
  {
    number: 23,
    entryKey: {
      kind: 'text',
      prompt: 'Die Schneedecke verdoppelt sich jeden Tag. Nach 24 Tagen ist die Wiese ganz bedeckt. An welchem Tag war sie halb bedeckt?',
      acceptedAnswers: ['23', 'tag 23', 'am 23'],
      inputMode: 'numeric',
    },
    challengeId: 'bridge',
    reward: fragments('Z16', 'S12', 'S19'),
  },
  {
    number: 24,
    entryKey: {
      kind: 'nonogram',
      prompt: 'Das große Bild',
      rowCount: FINALE_ROWS,
      columnCount: FINALE_COLUMNS,
      acceptedAnswers: FINALE_ANSWERS,
    },
    challengeId: 'adventure',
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

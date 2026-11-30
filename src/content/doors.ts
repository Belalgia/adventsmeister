import type { DoorDefinition } from '../domain/types.ts';
import { FINALE_ANSWERS, FINALE_CLUES, FINALE_COLUMNS, FINALE_ROWS, fragment } from './finale.ts';

/**
 * The 24 doors. To exchange a riddle or a challenge, edit only this file:
 * - entryKey: the brain teaser on the door (kinds: text, choice, lamps, nonogram).
 *   No titles: the player finds out on her own what a riddle is about.
 * - challengeId: any id from src/challenges/registry.ts
 * - reward: the fragment label (rows Z1–Z12, columns S1–S11) or the padlock code for door 24
 *
 * Doors are identified by their number. Changing content never affects saved progress.
 */
export const DOORS: readonly DoorDefinition[] = [
  {
    number: 1,
    entryKey: { kind: 'text', prompt: '21, 34, 55, 89, ?', acceptedAnswers: ['144'], inputMode: 'numeric' },
    challengeId: 'memory',
    reward: fragment('Z4'),
  },
  {
    number: 2,
    entryKey: { kind: 'text', prompt: '2, 4, 6, 8, ?', acceptedAnswers: ['10'], inputMode: 'numeric' },
    challengeId: 'simon',
    reward: fragment('S7'),
  },
  {
    number: 3,
    entryKey: { kind: 'text', prompt: '3, 6, 12, 24, ?', acceptedAnswers: ['48'], inputMode: 'numeric' },
    challengeId: 'lightsOut',
    reward: fragment('Z9'),
  },
  {
    number: 4,
    entryKey: {
      kind: 'text',
      prompt: 'Wie viele Ja/Nein-Fragen brauchst du höchstens, um eine Zahl von 1 bis 16 zu finden, wenn du immer halbierst?',
      acceptedAnswers: ['4', 'vier'],
      inputMode: 'numeric',
    },
    challengeId: 'higherLower',
    reward: fragment('S2'),
  },
  {
    number: 5,
    entryKey: { kind: 'text', prompt: 'Wie viele Monate haben 28 Tage?', acceptedAnswers: ['12', 'zwölf', 'alle'], inputMode: 'numeric' },
    challengeId: 'mastermind',
    reward: fragment('Z1'),
  },
  {
    number: 6,
    entryKey: { kind: 'text', prompt: 'NEBEL rückwärts gelesen?', acceptedAnswers: ['LEBEN'], inputMode: 'text' },
    challengeId: 'nikolausHouse',
    reward: fragment('S10'),
  },
  {
    number: 7,
    entryKey: { kind: 'text', prompt: '1, 4, 9, 16, ?', acceptedAnswers: ['25'], inputMode: 'numeric' },
    challengeId: 'slidingPuzzle',
    reward: fragment('Z12'),
  },
  {
    number: 8,
    entryKey: { kind: 'text', prompt: 'A, C, E, G, ?', acceptedAnswers: ['I'], inputMode: 'text' },
    challengeId: 'wordGuess',
    reward: fragment('S5'),
  },
  {
    number: 9,
    entryKey: { kind: 'text', prompt: '22 Uhr + 5 Stunden = ? Uhr', acceptedAnswers: ['3', '03', '3 uhr'], inputMode: 'numeric' },
    challengeId: 'ticTacToe',
    reward: fragment('Z6'),
  },
  {
    number: 10,
    entryKey: { kind: 'text', prompt: 'XII + XII = ?', acceptedAnswers: ['24', 'XXIV'], inputMode: 'text' },
    challengeId: 'starFlash',
    reward: fragment('S1'),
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
    reward: fragment('Z3'),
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
    reward: fragment('S8'),
  },
  {
    number: 13,
    entryKey: { kind: 'text', prompt: '1, 2, 4, 8, 16, ?', acceptedAnswers: ['32'], inputMode: 'numeric' },
    challengeId: 'hanoi',
    reward: fragment('Z10'),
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
    reward: fragment('S4'),
  },
  {
    number: 15,
    entryKey: { kind: 'text', prompt: '7 3 9 1 aufsteigend sortiert?', acceptedAnswers: ['1379', '1 3 7 9', '1,3,7,9'], inputMode: 'numeric' },
    challengeId: 'caveHats',
    reward: fragment('Z7'),
  },
  {
    number: 16,
    entryKey: { kind: 'text', prompt: '23, 29, 31, 37, ?', acceptedAnswers: ['41'], inputMode: 'numeric' },
    challengeId: 'ballSort',
    reward: fragment('S11'),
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
    reward: fragment('Z2'),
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
    reward: fragment('S6'),
  },
  {
    number: 19,
    entryKey: { kind: 'text', prompt: '1, 3, 6, 10, ?', acceptedAnswers: ['15'], inputMode: 'numeric' },
    challengeId: 'circuit',
    reward: fragment('Z11'),
  },
  {
    number: 20,
    entryKey: { kind: 'text', prompt: 'Quersumme von 2026?', acceptedAnswers: ['10'], inputMode: 'numeric' },
    challengeId: 'miniNonogram',
    reward: fragment('S3'),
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
    reward: fragment('Z5'),
  },
  {
    number: 22,
    entryKey: { kind: 'text', prompt: '1, 8, 27, ?', acceptedAnswers: ['64'], inputMode: 'numeric' },
    challengeId: 'queens',
    reward: fragment('S9'),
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
    reward: fragment('Z8'),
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

/**
 * The nonogram clues the player has earned so far: label → clue (e.g. "Z4" → "3 3").
 * Door 24 shows exactly these next to its rows and columns; the others stay empty.
 */
export function earnedClues(isChallengeSolved: (doorNumber: number) => boolean): Map<string, string> {
  const earned = new Map<string, string>();
  DOORS.forEach((door) => {
    if (door.reward.kind === 'fragment' && isChallengeSolved(door.number)) {
      earned.set(door.reward.label, FINALE_CLUES.get(door.reward.label) ?? '');
    }
  });
  return earned;
}

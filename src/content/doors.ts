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
    entryKey: {
      kind: 'text',
      prompt: 'Wie viele Lebkuchenherzen liegen auf dem Teller?',
      art: { kind: 'cookiePlate', hearts: 9, others: 14, seed: 2412 },
      acceptedAnswers: ['9', 'neun'],
      inputMode: 'numeric',
    },
    challengeId: 'starFlash',
    reward: fragments('S6'),
  },
  {
    number: 9,
    entryKey: {
      kind: 'choice',
      prompt: 'Welche goldene Kerze ist größer?',
      art: { kind: 'candleIllusion' },
      options: ['A', 'B', 'Gleich groß'],
      correctOption: 'Gleich groß',
    },
    challengeId: 'frost',
    reward: fragments('Z19'),
  },
  {
    number: 10,
    entryKey: {
      kind: 'text',
      prompt: 'Lege genau ein Streichholz um, damit die Rechnung stimmt. Wie lautet sie dann?',
      art: { kind: 'matchsticks', equation: '6+4=4' },
      // Two moves work: the middle stick of the 6 goes up right (0+4=4),
      // or the upright stick of the plus goes into the 6 (8-4=4).
      acceptedAnswers: ['0+4=4', '0 + 4 = 4', '8-4=4', '8 - 4 = 4'],
      inputMode: 'text',
    },
    challengeId: 'match3',
    reward: fragments('S11'),
  },
  {
    number: 11,
    entryKey: {
      kind: 'text',
      prompt: 'Ich habe vier Beine und fliege trotzdem. Auf dem Kopf trage ich ein Geweih. Einer von uns hat eine rote Nase. Wer bin ich?',
      acceptedAnswers: ['Rentier', 'ein Rentier', 'Rentiere', 'Rudolph', 'Rudolf'],
      inputMode: 'text',
    },
    challengeId: 'wordGuess',
    reward: fragments('Z8', 'S1'),
  },
  {
    number: 12,
    entryKey: {
      kind: 'choice',
      prompt: 'Falte das Netz zu einem Würfel. Was liegt dem ⭐ gegenüber?',
      // top, left, front, right, back, bottom: left and right face each other.
      art: { kind: 'cubeNet', faces: ['🔔', '⭐', '🎄', '🎁', '❄️', '🕯️'] },
      options: ['🔔', '🎄', '🎁', '❄️', '🕯️'],
      correctOption: '🎁',
    },
    challengeId: 'paperSnowflake',
    reward: fragments('Z15', 'S16'),
  },
  {
    number: 13,
    entryKey: {
      kind: 'text',
      prompt: '5 Kerzen brennen. 2 werden ausgepustet. Wie viele Kerzen bleiben am Ende übrig?',
      acceptedAnswers: ['2', 'zwei'],
      inputMode: 'numeric',
    },
    challengeId: 'lightsOut',
    reward: fragments('Z4', 'S7'),
  },
  {
    number: 14,
    entryKey: { kind: 'text', prompt: '21, 34, 55, 89, ?', acceptedAnswers: ['144'], inputMode: 'numeric' },
    challengeId: 'snowball',
    reward: fragments('Z11', 'S20'),
  },
  {
    number: 15,
    entryKey: {
      kind: 'text',
      prompt: 'Wie viele Dreiecke stecken in diesem Tannenbaum?',
      art: { kind: 'triangleTree' },
      acceptedAnswers: ['12', 'zwölf'],
      inputMode: 'numeric',
    },
    challengeId: 'treeDecor',
    reward: fragments('Z1', 'S13'),
  },
  {
    number: 16,
    entryKey: {
      kind: 'text',
      prompt: '1 + 2 + 3 + … + 999 + 1.000 = ?',
      acceptedAnswers: ['500500', '500.500', '500 500'],
      inputMode: 'numeric',
    },
    challengeId: 'reindeerPath',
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
    challengeId: 'pipes',
    reward: fragments('Z7', 'S10'),
  },
  {
    number: 18,
    entryKey: {
      kind: 'text',
      prompt: 'Jede Lampe zählt doppelt so viel wie ihre rechte Nachbarin. Die ganz rechts zählt 1. Welche Zahl leuchtet hier?',
      art: { kind: 'lampChain', lamps: '00101000' },
      acceptedAnswers: ['40', 'vierzig'],
      inputMode: 'numeric',
    },
    challengeId: 'runLength',
    reward: fragments('Z14', 'S2'),
  },
  {
    number: 19,
    entryKey: {
      kind: 'text',
      prompt: 'Start beim Stern. Folge den Pfeilen: → → ↑ ↑ ← ↓ ← ←. Wo landest du?',
      art: { kind: 'arrowGrid', size: 5, start: { row: 2, column: 2 } },
      acceptedAnswers: ['B2', 'B 2', '2B'],
      inputMode: 'text',
    },
    challengeId: 'iceSlide',
    reward: fragments('Z9', 'S17'),
  },
  {
    number: 20,
    entryKey: {
      kind: 'text',
      prompt: 'XIV + IX − VII = ?',
      acceptedAnswers: ['16', 'XVI', 'sechzehn'],
      inputMode: 'text',
    },
    challengeId: 'knightTour',
    reward: fragments('Z20', 'S8'),
  },
  {
    number: 21,
    entryKey: {
      kind: 'text',
      prompt: 'Beide Waagen sind im Gleichgewicht. Wie viele ⭐ wiegt ein 🎁?',
      art: {
        kind: 'balances',
        scales: [
          ['🎁', '🔔🔔🔔'],
          ['🔔🔔', '⭐⭐⭐⭐'],
        ],
      },
      acceptedAnswers: ['6', 'sechs'],
      inputMode: 'numeric',
    },
    challengeId: 'takuzu',
    reward: fragments('Z6', 'S15'),
  },
  {
    number: 22,
    entryKey: {
      kind: 'text',
      prompt: 'Schlitten und Glocke kosten zusammen 1,10 €. Der Schlitten kostet 1 € mehr als die Glocke. Wie viele Cent kostet die Glocke?',
      acceptedAnswers: ['5', '5 cent', '0,05', '0.05'],
      inputMode: 'numeric',
    },
    challengeId: 'queens',
    reward: fragments('Z3', 'Z12', 'S5'),
  },
  {
    number: 23,
    entryKey: {
      kind: 'text',
      // Trap at the end: multiplication comes before addition (10 + 5 × 4 = 30, not 60).
      prompt: '🎄 + 🎄 + 🎄 = 30\n🎄 + 🔔 + 🔔 = 20\n🔔 + ⭐ + ⭐ = 13\n🎄 + 🔔 × ⭐ = ?',
      acceptedAnswers: ['30', 'dreißig'],
      inputMode: 'numeric',
    },
    challengeId: 'mystery',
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

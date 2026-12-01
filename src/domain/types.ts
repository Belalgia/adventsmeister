import type { ComponentType } from 'react';

/**
 * Domain model of the calendar.
 *
 * A door combines three exchangeable parts:
 * - an entry key (small brain teaser on the door itself),
 * - a challenge (mini game behind the door), referenced by id from the challenge registry,
 * - a reward (nonogram fragment, or the padlock code behind door 24).
 */

/** The drawings of src/ui/art, by name. */
export type ArtName =
  | 'candyCane'
  | 'snowman'
  | 'bell'
  | 'candle'
  | 'present'
  | 'tree'
  | 'star'
  | 'santaHat'
  | 'gingerbread';

export interface SnowmanLook {
  hat: 'top' | 'bobble';
  broom: 'left' | 'right' | 'none';
  armsUp: boolean;
}

/** A picture that belongs to a riddle, drawn below the riddle text or on an answer button. */
export type KeyArt =
  /** A detail of a drawing, cut out by `viewBox` (canvas 0 0 100 100). */
  | { kind: 'closeUp'; art: ArtName; viewBox: string }
  | { kind: 'snowman'; look: SnowmanLook; silhouette: boolean }
  /** An analogue clock showing hours:minutes, as seen in a mirror. */
  | { kind: 'mirrorClock'; hours: number; minutes: number }
  /** A plate of Christmas cookies with exactly `hearts` gingerbread hearts among other cookies. */
  | { kind: 'cookiePlate'; hearts: number; others: number; seed: number }
  /** Two candles of equal height, one among tall and one among small candles. */
  | { kind: 'candleIllusion' }
  /** An equation laid out of matchsticks, e.g. "6+4=4". Digits, "+", "-" and "=". */
  | { kind: 'matchsticks'; equation: string }
  /** The net of a cube in a cross shape: top, then left, front, right, back, then bottom. */
  | { kind: 'cubeNet'; faces: readonly [string, string, string, string, string, string] }
  /** A tree drawn as a big triangle, cut by two lines from the top and one across. */
  | { kind: 'triangleTree' }
  /** A chain of lamps, '1' = lit, from left to right, without any labels. */
  | { kind: 'lampChain'; lamps: string }
  /** A grid with columns A, B, C … and rows 1, 2, 3 …, and a star on the start field. */
  | { kind: 'arrowGrid'; size: number; start: { row: number; column: number } }
  /** Balanced scales, one per entry: what lies on the left pan weighs as much as the right pan. */
  | { kind: 'balances'; scales: readonly (readonly [left: string, right: string])[] };

interface EntryKeyBase {
  /**
   * The riddle itself, kept short and without story.
   * There is deliberately no title: naming the topic ("Fibonacci", "Primzahlen") would give the
   * solution away. Finding out what the riddle is about is part of the riddle.
   */
  prompt: string;
  art?: KeyArt;
}

export interface TextEntryKey extends EntryKeyBase {
  kind: 'text';
  acceptedAnswers: readonly string[];
  inputMode: 'numeric' | 'text';
  /**
   * Answer by tapping these symbols instead of typing (for emoji the phone keyboard hides).
   * A reset button clears the answer.
   */
  symbols?: readonly string[];
}

export interface ChoiceEntryKey extends EntryKeyBase {
  kind: 'choice';
  options: readonly string[];
  correctOption: string;
  /** A picture per option, same order as `options`. */
  optionArt?: readonly KeyArt[];
}

export interface LampsEntryKey extends EntryKeyBase {
  kind: 'lamps';
  /** Place values of the lamps from left to right, e.g. [8, 4, 2, 1]. */
  placeValues: readonly number[];
  target: number;
  /** Lamps without their numbers: knowing what each one is worth is part of the riddle. */
  hideValues?: boolean;
}

export interface NonogramEntryKey extends EntryKeyBase {
  kind: 'nonogram';
  rowCount: number;
  columnCount: number;
  acceptedAnswers: readonly string[];
}

export type EntryKeyDefinition = TextEntryKey | ChoiceEntryKey | LampsEntryKey | NonogramEntryKey;

export type Reward =
  /**
   * Clues of the door 24 nonogram: labels such as "Z4" (row 4) or "S7" (column 7),
   * and the text the player sees, one clue per line ("Z4: 3 3").
   */
  | { kind: 'fragment'; labels: readonly string[]; text: string }
  | { kind: 'padlockCode' };

export interface DoorDefinition {
  number: number;
  entryKey: EntryKeyDefinition;
  challengeId: string;
  reward: Reward;
}

/** Data a challenge may need from the unlocked session. Lives in memory only. */
export interface ChallengeContext {
  /** Name of the player, decrypted from the vault (never written into the code). */
  recipientName: string;
  /** Code of the real padlock, decrypted from the vault. */
  padlockCode: string;
}

export interface ChallengeProps {
  /** Call once when the player has won. */
  onSolved: () => void;
  /** Call once when the attempt is lost (only challenges with a rule can fail). */
  onFailed: () => void;
  /**
   * Saved position inside a long challenge (0 = from the start). Short challenges ignore it.
   * A failed attempt keeps the checkpoint, so the next attempt resumes there.
   */
  checkpoint: number;
  /** Persists a new checkpoint immediately. */
  onCheckpoint: (checkpoint: number) => void;
  context: ChallengeContext;
}

/** Background music while a challenge is played. 'none' keeps silence (e.g. for listening games). */
export type ChallengeMusic = 'challenge' | 'adventure' | 'none';

export interface ChallengeDefinition {
  id: string;
  title: string;
  /** One or two sentences that explain how to play. Always visible above the game. */
  howTo: string;
  /**
   * The constraint of the attempt (time limit, max moves, no mistakes …).
   * When set, an info dialog shows it and must be confirmed before the game starts,
   * and the challenge may call onFailed.
   */
  rule?: string;
  /** Defaults to 'challenge'. */
  music?: ChallengeMusic;
  /** Played against the clock: the music runs faster. */
  timed?: boolean;
  /** Something to try out in the "Bevor es losgeht" dialog, before the attempt starts (e.g. hearing the noises). */
  Preview?: ComponentType;
  Component: ComponentType<ChallengeProps>;
}

import type { ComponentType } from 'react';

/**
 * Domain model of the calendar.
 *
 * A door combines three exchangeable parts:
 * - an entry key (small brain teaser on the door itself),
 * - a challenge (mini game behind the door), referenced by id from the challenge registry,
 * - a reward (nonogram fragment, or the padlock code behind door 24).
 */

interface EntryKeyBase {
  /**
   * The riddle itself, kept short and without story.
   * There is deliberately no title: naming the topic ("Fibonacci", "Primzahlen") would give the
   * solution away. Finding out what the riddle is about is part of the riddle.
   */
  prompt: string;
}

export interface TextEntryKey extends EntryKeyBase {
  kind: 'text';
  acceptedAnswers: readonly string[];
  inputMode: 'numeric' | 'text';
}

export interface ChoiceEntryKey extends EntryKeyBase {
  kind: 'choice';
  options: readonly string[];
  correctOption: string;
}

export interface LampsEntryKey extends EntryKeyBase {
  kind: 'lamps';
  /** Place values of the lamps from left to right, e.g. [8, 4, 2, 1]. */
  placeValues: readonly number[];
  target: number;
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
  Component: ComponentType<ChallengeProps>;
}

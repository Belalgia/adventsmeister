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
  /** Short label shown above the riddle, e.g. "Fibonacci". */
  title: string;
  /** The riddle itself, kept short and without story. */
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
  | { kind: 'fragment'; text: string }
  | { kind: 'padlockCode' };

export interface DoorDefinition {
  number: number;
  entryKey: EntryKeyDefinition;
  challengeId: string;
  reward: Reward;
}

export interface ChallengeProps {
  /** Call once when the player has won. */
  onSolved: () => void;
  /** Call once when the attempt is lost (only challenges with a rule can fail). */
  onFailed: () => void;
}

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
  Component: ComponentType<ChallengeProps>;
}

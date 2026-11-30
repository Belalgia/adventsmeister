/**
 * Persisted progress of one player.
 *
 * Stability rules (see docs/ARCHITECTURE.md, "Speicherstand"):
 * - Doors are keyed by a stable id ("door-01" … "door-24"), never by array position.
 * - The schema carries a version. Every change to the shape needs a migration.
 * - Unknown keys are dropped, missing doors get defaults, so content updates never wipe progress.
 */

export const CURRENT_SCHEMA_VERSION = 2;

export interface DoorProgress {
  keySolved: boolean;
  challengeSolved: boolean;
  /** Epoch milliseconds of the last failed challenge attempt, null if none. */
  lastFailedAt: number | null;
  /**
   * Saved position inside a long challenge (e.g. the number of finished stations of the
   * door 24 adventure). 0 for challenges without checkpoints. Since schema version 2.
   */
  checkpoint: number;
}

export interface FinaleNotes {
  /** Cell states of the door 24 nonogram scratch grid, row by row. */
  cells: number[];
}

export interface ProgressState {
  schemaVersion: typeof CURRENT_SCHEMA_VERSION;
  doors: Record<string, DoorProgress>;
  finaleNotes: FinaleNotes;
}

export function doorId(doorNumber: number): string {
  return `door-${String(doorNumber).padStart(2, '0')}`;
}

export function emptyDoorProgress(): DoorProgress {
  return { keySolved: false, challengeSolved: false, lastFailedAt: null, checkpoint: 0 };
}

export function emptyProgress(): ProgressState {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    doors: {},
    finaleNotes: { cells: [] },
  };
}

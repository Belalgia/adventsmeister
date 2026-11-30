import {
  CURRENT_SCHEMA_VERSION,
  emptyDoorProgress,
  emptyProgress,
  type DoorProgress,
  type FinaleNotes,
  type ProgressState,
} from './progressSchema.ts';

/**
 * Turns whatever is found in storage into a valid, current ProgressState.
 *
 * - Data from older schema versions is migrated step by step.
 * - Corrupt fields are replaced by defaults instead of throwing, so a single broken value
 *   never costs the player the rest of the progress.
 *
 * To change the schema: bump CURRENT_SCHEMA_VERSION and add a migration from the previous version.
 */

type UnknownRecord = Record<string, unknown>;

type Migration = (data: UnknownRecord) => UnknownRecord;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Version 1 → 2:
 * - every door gets a checkpoint (0), used by long challenges such as the door 24 adventure,
 * - the free-text clue notes of door 24 are dropped: the clues are now filled in automatically.
 *   The painted cells are kept.
 */
function migrateFrom1(data: UnknownRecord): UnknownRecord {
  const doors: UnknownRecord = {};
  if (isRecord(data.doors)) {
    Object.entries(data.doors).forEach(([id, door]) => {
      doors[id] = isRecord(door) ? { ...door, checkpoint: 0 } : door;
    });
  }
  const finaleNotes = isRecord(data.finaleNotes) ? { cells: data.finaleNotes.cells } : data.finaleNotes;
  return { ...data, schemaVersion: 2, doors, finaleNotes };
}

/** Key: version the migration starts from. */
const MIGRATIONS: Record<number, Migration> = {
  1: migrateFrom1,
};

function sanitizeDoor(value: unknown): DoorProgress {
  const defaults = emptyDoorProgress();
  if (!isRecord(value)) {
    return defaults;
  }
  return {
    keySolved: typeof value.keySolved === 'boolean' ? value.keySolved : defaults.keySolved,
    challengeSolved:
      typeof value.challengeSolved === 'boolean' ? value.challengeSolved : defaults.challengeSolved,
    lastFailedAt:
      typeof value.lastFailedAt === 'number' && Number.isFinite(value.lastFailedAt)
        ? value.lastFailedAt
        : null,
    checkpoint:
      typeof value.checkpoint === 'number' && Number.isInteger(value.checkpoint) && value.checkpoint >= 0
        ? value.checkpoint
        : defaults.checkpoint,
  };
}

function sanitizeFinaleNotes(value: unknown): FinaleNotes {
  if (!isRecord(value)) {
    return emptyProgress().finaleNotes;
  }
  const cells = Array.isArray(value.cells)
    ? value.cells.filter((cell): cell is number => Number.isInteger(cell))
    : [];
  return { cells };
}

function sanitizeCurrent(data: UnknownRecord): ProgressState {
  const doors: Record<string, DoorProgress> = {};
  if (isRecord(data.doors)) {
    Object.entries(data.doors).forEach(([id, door]) => {
      if (/^door-\d{2}$/.test(id)) {
        doors[id] = sanitizeDoor(door);
      }
    });
  }
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    doors,
    finaleNotes: sanitizeFinaleNotes(data.finaleNotes),
  };
}

export function migrateProgress(raw: unknown): ProgressState {
  if (!isRecord(raw)) {
    return emptyProgress();
  }
  let data = raw;
  let version = typeof data.schemaVersion === 'number' ? data.schemaVersion : CURRENT_SCHEMA_VERSION;

  if (version > CURRENT_SCHEMA_VERSION) {
    // Written by a newer app version (e.g. a stale cached client). Keep what we understand.
    return sanitizeCurrent(data);
  }

  while (version < CURRENT_SCHEMA_VERSION) {
    const migration = MIGRATIONS[version];
    if (!migration) {
      return sanitizeCurrent(data);
    }
    data = migration(data);
    version += 1;
  }
  return sanitizeCurrent(data);
}

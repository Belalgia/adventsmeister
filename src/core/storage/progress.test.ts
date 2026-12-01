import {
  getDoorProgress,
  markChallengeFailed,
  markChallengeSolved,
  markKeySolved,
  saveCheckpoint,
  updateFinaleNotes,
} from './progressActions.ts';
import { migrateProgress } from './progressMigrations.ts';
import { ProgressRepository, type KeyValueStorage } from './progressRepository.ts';
import { CURRENT_SCHEMA_VERSION, doorId, emptyProgress } from './progressSchema.ts';

class MemoryStorage implements KeyValueStorage {
  readonly data = new Map<string, string>();
  getItem(key: string) {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.data.set(key, value);
  }
}

describe('progress actions', () => {
  it('records key, challenge and failure without mutating the input', () => {
    const start = emptyProgress();
    const keyed = markKeySolved(start, 'door-01');
    expect(getDoorProgress(start, 'door-01').keySolved).toBe(false);
    expect(getDoorProgress(keyed, 'door-01').keySolved).toBe(true);

    const failed = markChallengeFailed(keyed, 'door-01', 42);
    expect(getDoorProgress(failed, 'door-01')).toEqual({
      keySolved: true,
      challengeSolved: false,
      lastFailedAt: 42,
      checkpoint: 0,
    });

    const solved = markChallengeSolved(failed, 'door-01');
    expect(getDoorProgress(solved, 'door-01')).toEqual({
      keySolved: true,
      challengeSolved: true,
      lastFailedAt: null,
      checkpoint: 0,
    });
  });

  it('stores finale notes', () => {
    const notes = { cells: [1, 0, 2] };
    expect(updateFinaleNotes(emptyProgress(), notes).finaleNotes).toEqual(notes);
  });

  it('stores a checkpoint without touching the other door fields', () => {
    const keyed = markKeySolved(emptyProgress(), 'door-24');
    const saved = saveCheckpoint(keyed, 'door-24', 3);
    expect(getDoorProgress(saved, 'door-24')).toEqual({
      keySolved: true,
      challengeSolved: false,
      lastFailedAt: null,
      checkpoint: 3,
    });
  });

  it('formats stable door ids', () => {
    expect(doorId(1)).toBe('door-01');
    expect(doorId(24)).toBe('door-24');
  });
});

describe('progress migration and sanitising', () => {
  it('returns an empty state for garbage', () => {
    expect(migrateProgress(null)).toEqual(emptyProgress());
    expect(migrateProgress('text')).toEqual(emptyProgress());
    expect(migrateProgress([1, 2])).toEqual(emptyProgress());
  });

  it('keeps valid doors and repairs broken fields instead of dropping everything', () => {
    const migrated = migrateProgress({
      schemaVersion: CURRENT_SCHEMA_VERSION,
      doors: {
        'door-01': { keySolved: true, challengeSolved: true, lastFailedAt: null, checkpoint: 2 },
        'door-02': { keySolved: 'yes', challengeSolved: true, lastFailedAt: 'soon', checkpoint: -1 },
        'not-a-door': { keySolved: true },
      },
      finaleNotes: { cells: [1, 'x', 2] },
    });
    expect(migrated.doors['door-01']).toEqual({ keySolved: true, challengeSolved: true, lastFailedAt: null, checkpoint: 2 });
    expect(migrated.doors['door-02']).toEqual({ keySolved: false, challengeSolved: true, lastFailedAt: null, checkpoint: 0 });
    expect(migrated.doors['not-a-door']).toBeUndefined();
    expect(migrated.finaleNotes).toEqual({ cells: [1, 2] });
  });

  it('migrates a version 1 save without losing any progress', () => {
    const versionOne = {
      schemaVersion: 1,
      doors: {
        'door-01': { keySolved: true, challengeSolved: true, lastFailedAt: null },
        'door-02': { keySolved: true, challengeSolved: false, lastFailedAt: 1700000000000 },
      },
      finaleNotes: { cells: [1, 2, 0], clues: { Z1: '5' } },
    };
    const migrated = migrateProgress(versionOne);
    expect(migrated.schemaVersion).toBe(2);
    expect(migrated.doors['door-01']).toEqual({ keySolved: true, challengeSolved: true, lastFailedAt: null, checkpoint: 0 });
    expect(migrated.doors['door-02']).toEqual({
      keySolved: true,
      challengeSolved: false,
      lastFailedAt: 1700000000000,
      checkpoint: 0,
    });
    expect(migrated.finaleNotes).toEqual({ cells: [1, 2, 0] });
  });

  it('keeps known data written by a newer app version', () => {
    const migrated = migrateProgress({
      schemaVersion: CURRENT_SCHEMA_VERSION + 5,
      doors: { 'door-03': { keySolved: true, challengeSolved: false, lastFailedAt: null } },
      futureField: true,
    });
    expect(migrated.doors['door-03']?.keySolved).toBe(true);
    expect(migrated.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
  });
});

describe('progress repository', () => {
  it('persists and reloads progress', () => {
    const storage = new MemoryStorage();
    const repository = new ProgressRepository(storage, 'test', 'user');
    const state = markChallengeSolved(emptyProgress(), 'door-05');
    repository.save(state);
    expect(new ProgressRepository(storage, 'test', 'user').load()).toEqual(state);
  });

  it('separates user and admin progress', () => {
    const storage = new MemoryStorage();
    new ProgressRepository(storage, 'test', 'admin').save(markChallengeSolved(emptyProgress(), 'door-01'));
    expect(new ProgressRepository(storage, 'test', 'user').load()).toEqual(emptyProgress());
  });

  it('survives corrupt JSON and failing storage', () => {
    const storage = new MemoryStorage();
    storage.setItem('test:progress:user', '{broken');
    expect(new ProgressRepository(storage, 'test', 'user').load()).toEqual(emptyProgress());

    const failing: KeyValueStorage = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('full');
      },
    };
    const repository = new ProgressRepository(failing, 'test', 'user');
    expect(repository.load()).toEqual(emptyProgress());
    expect(() => repository.save(emptyProgress())).not.toThrow();
  });
});

describe('session cache', () => {
  const session = { role: 'user' as const, payload: { recipientName: 'Testname', padlockCode: '7125' } };

  function memoryStorage() {
    const data = new Map<string, string>();
    return {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => {
        data.set(key, value);
      },
    };
  }

  it('keeps the session for the same vault', async () => {
    const { loadSession, saveSession } = await import('../../state/session.ts');
    const storage = memoryStorage();
    saveSession(session, storage, 'vault-a');
    expect(loadSession(storage, 'vault-a')).toEqual(session);
  });

  it('forgets a session from an older vault, so new secrets are read again', async () => {
    const { loadSession, saveSession } = await import('../../state/session.ts');
    const storage = memoryStorage();
    saveSession(session, storage, 'vault-a');
    expect(loadSession(storage, 'vault-b')).toBeNull();
  });
});

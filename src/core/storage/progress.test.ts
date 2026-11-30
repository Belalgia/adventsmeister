import { getDoorProgress, markChallengeFailed, markChallengeSolved, markKeySolved, updateFinaleNotes } from './progressActions.ts';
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
    expect(getDoorProgress(failed, 'door-01')).toEqual({ keySolved: true, challengeSolved: false, lastFailedAt: 42 });

    const solved = markChallengeSolved(failed, 'door-01');
    expect(getDoorProgress(solved, 'door-01')).toEqual({ keySolved: true, challengeSolved: true, lastFailedAt: null });
  });

  it('stores finale notes', () => {
    const notes = { cells: [1, 0, 2], clues: { Z1: '5' } };
    expect(updateFinaleNotes(emptyProgress(), notes).finaleNotes).toEqual(notes);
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
        'door-01': { keySolved: true, challengeSolved: true, lastFailedAt: null },
        'door-02': { keySolved: 'yes', challengeSolved: true, lastFailedAt: 'soon' },
        'not-a-door': { keySolved: true },
      },
      finaleNotes: { cells: [1, 'x', 2], clues: { Z1: '5', Z2: 7 } },
    });
    expect(migrated.doors['door-01']).toEqual({ keySolved: true, challengeSolved: true, lastFailedAt: null });
    expect(migrated.doors['door-02']).toEqual({ keySolved: false, challengeSolved: true, lastFailedAt: null });
    expect(migrated.doors['not-a-door']).toBeUndefined();
    expect(migrated.finaleNotes).toEqual({ cells: [1, 2], clues: { Z1: '5' } });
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

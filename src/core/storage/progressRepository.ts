import type { AccessRole } from '../crypto/secretVault.ts';
import { migrateProgress } from './progressMigrations.ts';
import { emptyProgress, type ProgressState } from './progressSchema.ts';

/**
 * Reads and writes progress in localStorage.
 *
 * User and admin progress live under separate keys, so testing with the admin code
 * never touches the real player's progress on the same device.
 */

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export class ProgressRepository {
  private readonly storage: KeyValueStorage;
  private readonly key: string;

  constructor(storage: KeyValueStorage, namespace: string, role: AccessRole) {
    this.storage = storage;
    this.key = `${namespace}:progress:${role}`;
  }

  load(): ProgressState {
    try {
      const raw = this.storage.getItem(this.key);
      if (raw === null) {
        return emptyProgress();
      }
      return migrateProgress(JSON.parse(raw));
    } catch {
      // Unreadable JSON or blocked storage: start fresh instead of crashing.
      return emptyProgress();
    }
  }

  save(state: ProgressState): void {
    try {
      this.storage.setItem(this.key, JSON.stringify(state));
    } catch {
      // Storage full or unavailable (e.g. private mode). The session keeps working in memory.
    }
  }
}

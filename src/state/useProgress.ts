import { useCallback, useEffect, useMemo, useState } from 'react';
import { CALENDAR_CONFIG } from '../config/calendarConfig.ts';
import type { AccessRole } from '../core/crypto/secretVault.ts';
import {
  getDoorProgress,
  markChallengeFailed,
  markChallengeSolved,
  markKeySolved,
  saveCheckpoint,
  updateFinaleNotes,
} from '../core/storage/progressActions.ts';
import { ProgressRepository, type KeyValueStorage } from '../core/storage/progressRepository.ts';
import { doorId, emptyProgress, type DoorProgress, type FinaleNotes, type ProgressState } from '../core/storage/progressSchema.ts';

export interface ProgressApi {
  state: ProgressState;
  door: (doorNumber: number) => DoorProgress;
  solveKey: (doorNumber: number) => void;
  solveChallenge: (doorNumber: number) => void;
  failChallenge: (doorNumber: number) => void;
  saveCheckpoint: (doorNumber: number, checkpoint: number) => void;
  saveFinaleNotes: (notes: FinaleNotes) => void;
  reset: () => void;
}

/** Progress of the current role, loaded once and written back on every change. */
export function useProgress(role: AccessRole, storage: KeyValueStorage = localStorage): ProgressApi {
  const repository = useMemo(
    () => new ProgressRepository(storage, CALENDAR_CONFIG.storageNamespace, role),
    [storage, role],
  );
  const [state, setState] = useState<ProgressState>(() => repository.load());

  useEffect(() => {
    repository.save(state);
  }, [repository, state]);

  const door = useCallback((doorNumber: number) => getDoorProgress(state, doorId(doorNumber)), [state]);
  const solveKey = useCallback((doorNumber: number) => setState((current) => markKeySolved(current, doorId(doorNumber))), []);
  const solveChallenge = useCallback(
    (doorNumber: number) => setState((current) => markChallengeSolved(current, doorId(doorNumber))),
    [],
  );
  const failChallenge = useCallback(
    (doorNumber: number) => setState((current) => markChallengeFailed(current, doorId(doorNumber), Date.now())),
    [],
  );
  const saveDoorCheckpoint = useCallback(
    (doorNumber: number, checkpoint: number) =>
      setState((current) => saveCheckpoint(current, doorId(doorNumber), checkpoint)),
    [],
  );
  const saveFinaleNotes = useCallback((notes: FinaleNotes) => setState((current) => updateFinaleNotes(current, notes)), []);
  const reset = useCallback(() => setState(emptyProgress()), []);

  return {
    state,
    door,
    solveKey,
    solveChallenge,
    failChallenge,
    saveCheckpoint: saveDoorCheckpoint,
    saveFinaleNotes,
    reset,
  };
}

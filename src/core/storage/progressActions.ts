import { emptyDoorProgress, type DoorProgress, type FinaleNotes, type ProgressState } from './progressSchema.ts';

/** Pure state transitions. They never mutate the given state. */

export function getDoorProgress(state: ProgressState, id: string): DoorProgress {
  return state.doors[id] ?? emptyDoorProgress();
}

function updateDoor(
  state: ProgressState,
  id: string,
  update: (door: DoorProgress) => DoorProgress,
): ProgressState {
  return {
    ...state,
    doors: { ...state.doors, [id]: update(getDoorProgress(state, id)) },
  };
}

export function markKeySolved(state: ProgressState, id: string): ProgressState {
  return updateDoor(state, id, (door) => ({ ...door, keySolved: true }));
}

export function markChallengeSolved(state: ProgressState, id: string): ProgressState {
  return updateDoor(state, id, (door) => ({
    ...door,
    keySolved: true,
    challengeSolved: true,
    lastFailedAt: null,
  }));
}

export function saveCheckpoint(state: ProgressState, id: string, checkpoint: number): ProgressState {
  return updateDoor(state, id, (door) => ({ ...door, checkpoint }));
}

export function markChallengeFailed(state: ProgressState, id: string, now: number): ProgressState {
  return updateDoor(state, id, (door) => ({ ...door, lastFailedAt: now }));
}

export function updateFinaleNotes(state: ProgressState, notes: FinaleNotes): ProgressState {
  return { ...state, finaleNotes: notes };
}

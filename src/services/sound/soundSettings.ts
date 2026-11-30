import { useSyncExternalStore } from 'react';
import { CALENDAR_CONFIG } from '../../config/calendarConfig.ts';

/**
 * The mute switch for all sound effects and music.
 *
 * Stored per device under its own key, separate from the progress: a device setting is not
 * part of the game state, and clearing it can never cost progress.
 */

const STORAGE_KEY = `${CALENDAR_CONFIG.storageNamespace}:settings:sound`;

type Listener = () => void;

const listeners = new Set<Listener>();

function readStoredValue(): boolean {
  try {
    return globalThis.localStorage?.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

let enabled = readStoredValue();

export function isSoundEnabled(): boolean {
  return enabled;
}

export function setSoundEnabled(value: boolean): void {
  enabled = value;
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, value ? 'on' : 'off');
  } catch {
    // Not persisted (private mode); the switch still works for this session.
  }
  listeners.forEach((listener) => listener());
}

export function subscribeSoundSetting(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** React binding: re-renders when the switch changes anywhere in the app. */
export function useSoundEnabled(): boolean {
  return useSyncExternalStore(subscribeSoundSetting, isSoundEnabled, isSoundEnabled);
}

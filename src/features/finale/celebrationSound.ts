import type { AccessRole } from '../../core/crypto/secretVault.ts';
import { setSoundEnabled } from '../../services/sound/soundSettings.ts';

/**
 * The celebration piece has to be heard once: the first time the calendar shows the celebration,
 * the sound is switched on even if it was muted during the game. Afterwards the mute switch is
 * respected again.
 */
type FlagStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function flagKey(role: AccessRole): string {
  return `adventsmeister:celebration-heard:${role}`;
}

function defaultStorage(): FlagStorage | undefined {
  return globalThis.localStorage;
}

/** Switches the sound on if this is the first visit of the celebration. */
export function unmuteForFirstCelebration(role: AccessRole, storage: FlagStorage | undefined = defaultStorage()): void {
  try {
    if (storage?.getItem(flagKey(role)) === 'yes') {
      return;
    }
    storage?.setItem(flagKey(role), 'yes');
  } catch {
    // Without storage the celebration simply unmutes every time.
  }
  setSoundEnabled(true);
}

/** For the admin reset: the next celebration counts as the first one again. */
export function forgetCelebrationHeard(role: AccessRole, storage: FlagStorage | undefined = defaultStorage()): void {
  try {
    storage?.removeItem(flagKey(role));
  } catch {
    // Nothing stored, nothing to forget.
  }
}

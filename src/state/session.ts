import type { UnlockedVault } from '../core/crypto/secretVault.ts';
import { CALENDAR_CONFIG } from '../config/calendarConfig.ts';

/**
 * The unlocked session lives in sessionStorage: it survives reloads of the same tab,
 * but the access code is asked again whenever the app is started fresh.
 */
const SESSION_KEY = `${CALENDAR_CONFIG.storageNamespace}:session`;

function isUnlockedVault(value: unknown): value is UnlockedVault {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  const payload = candidate.payload as Record<string, unknown> | undefined;
  return (
    (candidate.role === 'user' || candidate.role === 'admin') &&
    typeof payload?.recipientName === 'string' &&
    typeof payload.padlockCode === 'string'
  );
}

export function loadSession(storage: Pick<Storage, 'getItem'> = sessionStorage): UnlockedVault | null {
  try {
    const raw = storage.getItem(SESSION_KEY);
    if (raw === null) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    return isUnlockedVault(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveSession(session: UnlockedVault, storage: Pick<Storage, 'setItem'> = sessionStorage): void {
  try {
    storage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Without sessionStorage the code is simply asked again after a reload.
  }
}

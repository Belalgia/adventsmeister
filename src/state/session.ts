import type { UnlockedVault, Vault } from '../core/crypto/secretVault.ts';
import { CALENDAR_CONFIG } from '../config/calendarConfig.ts';
import { VAULT } from '../config/vault.generated.ts';

/**
 * The unlocked session lives in sessionStorage: it survives reloads of the same tab,
 * but the access code is asked again whenever the app is started fresh.
 *
 * The session remembers which vault it was unlocked from. After a new vault is deployed
 * (e.g. a changed padlock code), an old session no longer counts and the code is asked again,
 * so the app never keeps showing the old secrets.
 */
const SESSION_KEY = `${CALENDAR_CONFIG.storageNamespace}:session`;

/** Changes with every generated vault: every generation draws new random salts. */
export function vaultFingerprint(vault: Vault): string {
  return vault.entries.map((entry) => entry.keySalt).join(':');
}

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

export function loadSession(
  storage: Pick<Storage, 'getItem'> = sessionStorage,
  fingerprint: string = vaultFingerprint(VAULT),
): UnlockedVault | null {
  try {
    const raw = storage.getItem(SESSION_KEY);
    if (raw === null) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    const fromThisVault = typeof parsed === 'object' && parsed !== null && (parsed as { vault?: unknown }).vault === fingerprint;
    if (!fromThisVault || !isUnlockedVault(parsed)) {
      return null;
    }
    return { role: parsed.role, payload: parsed.payload };
  } catch {
    return null;
  }
}

export function saveSession(
  session: UnlockedVault,
  storage: Pick<Storage, 'setItem'> = sessionStorage,
  fingerprint: string = vaultFingerprint(VAULT),
): void {
  try {
    storage.setItem(SESSION_KEY, JSON.stringify({ ...session, vault: fingerprint }));
  } catch {
    // Without sessionStorage the code is simply asked again after a reload.
  }
}

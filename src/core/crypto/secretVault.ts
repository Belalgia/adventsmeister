import {
  base64ToBytes,
  bytesToBase64,
  bytesToHex,
  bytesToUtf8,
  constantTimeEquals,
  hexToBytes,
  utf8ToBytes,
} from './encoding.ts';

/**
 * The vault never stores an access code in plain text.
 *
 * For every access code it keeps:
 * - a PBKDF2 verifier hash (to check an entered code), and
 * - an AES-GCM encrypted payload whose key is derived from the same code with a different salt.
 *
 * Personal data (the recipient's name, the padlock code) therefore only exists in plain text
 * in the memory of a device whose user typed the correct code.
 */

export type AccessRole = 'user' | 'admin';

export interface VaultPayload {
  recipientName: string;
  padlockCode: string;
  /** Where the real gift waits, e.g. "unter dem Weihnachtsbaum". Missing in vaults made before the finale. */
  giftLocation?: string;
}

export interface VaultEntry {
  role: AccessRole;
  verifierSalt: string;
  verifierHash: string;
  keySalt: string;
  iv: string;
  ciphertext: string;
}

export interface Vault {
  iterations: number;
  entries: VaultEntry[];
}

export interface UnlockedVault {
  role: AccessRole;
  payload: VaultPayload;
}

const VERIFIER_BITS = 256;
const AES_KEY_BITS = 256;

function normalizeCode(code: string): string {
  return code.trim();
}

async function importPassword(code: string): Promise<CryptoKey> {
  return crypto.subtle.importKey('raw', utf8ToBytes(normalizeCode(code)), 'PBKDF2', false, [
    'deriveBits',
    'deriveKey',
  ]);
}

async function deriveVerifier(code: string, saltHex: string, iterations: number): Promise<string> {
  const password = await importPassword(code);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: hexToBytes(saltHex), iterations },
    password,
    VERIFIER_BITS,
  );
  return bytesToHex(new Uint8Array(bits));
}

async function deriveAesKey(code: string, saltHex: string, iterations: number): Promise<CryptoKey> {
  const password = await importPassword(code);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: hexToBytes(saltHex), iterations },
    password,
    { name: 'AES-GCM', length: AES_KEY_BITS },
    false,
    ['encrypt', 'decrypt'],
  );
}

function randomHex(byteLength: number): string {
  return bytesToHex(crypto.getRandomValues(new Uint8Array(byteLength)));
}

/** Creates one vault entry. Used by the secrets generation script and by tests. */
export async function createVaultEntry(
  role: AccessRole,
  code: string,
  payload: VaultPayload,
  iterations: number,
): Promise<VaultEntry> {
  const verifierSalt = randomHex(16);
  const keySalt = randomHex(16);
  const iv = randomHex(12);
  const verifierHash = await deriveVerifier(code, verifierSalt, iterations);
  const key = await deriveAesKey(code, keySalt, iterations);
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: hexToBytes(iv) },
    key,
    utf8ToBytes(JSON.stringify(payload)),
  );
  return {
    role,
    verifierSalt,
    verifierHash,
    keySalt,
    iv,
    ciphertext: bytesToBase64(new Uint8Array(encrypted)),
  };
}

function isVaultPayload(value: unknown): value is VaultPayload {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.recipientName === 'string' &&
    typeof candidate.padlockCode === 'string' &&
    (candidate.giftLocation === undefined || typeof candidate.giftLocation === 'string')
  );
}

/**
 * Tries the entered code against every vault entry.
 * Returns the role and decrypted payload, or null when the code is wrong.
 */
export async function unlockVault(vault: Vault, code: string): Promise<UnlockedVault | null> {
  for (const entry of vault.entries) {
    const verifier = await deriveVerifier(code, entry.verifierSalt, vault.iterations);
    if (!constantTimeEquals(verifier, entry.verifierHash)) {
      continue;
    }
    const key = await deriveAesKey(code, entry.keySalt, vault.iterations);
    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: hexToBytes(entry.iv) },
      key,
      base64ToBytes(entry.ciphertext),
    );
    const parsed: unknown = JSON.parse(bytesToUtf8(new Uint8Array(decrypted)));
    if (!isVaultPayload(parsed)) {
      throw new Error('The vault payload has an unexpected shape.');
    }
    return { role: entry.role, payload: parsed };
  }
  return null;
}

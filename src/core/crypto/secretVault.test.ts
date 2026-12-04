import { VAULT } from '../../config/vault.generated.ts';
import { createTestVault, TEST_ADMIN_CODE, TEST_PAYLOAD, TEST_USER_CODE } from '../../test/testVault.ts';
import { bytesToHex, constantTimeEquals, hexToBytes } from './encoding.ts';
import { createVaultEntry, unlockVault } from './secretVault.ts';

describe('secret vault', () => {
  it('unlocks the user role with the user code', async () => {
    const vault = await createTestVault();
    await expect(unlockVault(vault, TEST_USER_CODE)).resolves.toEqual({ role: 'user', payload: TEST_PAYLOAD });
  });

  it('keeps the gift location encrypted and returns it on unlock', async () => {
    const payload = { ...TEST_PAYLOAD, giftLocation: 'im Keller' };
    const entry = await createVaultEntry('user', TEST_USER_CODE, payload, 1000);
    expect(JSON.stringify(entry)).not.toContain('Keller');
    await expect(unlockVault({ iterations: 1000, entries: [entry] }, TEST_USER_CODE)).resolves.toEqual({ role: 'user', payload });
  });

  it('unlocks the admin role with the admin code', async () => {
    const vault = await createTestVault();
    const result = await unlockVault(vault, TEST_ADMIN_CODE);
    expect(result?.role).toBe('admin');
  });

  it('ignores surrounding whitespace of the entered code', async () => {
    const vault = await createTestVault();
    const result = await unlockVault(vault, `  ${TEST_USER_CODE} `);
    expect(result?.role).toBe('user');
  });

  it('rejects wrong codes', async () => {
    const vault = await createTestVault();
    await expect(unlockVault(vault, '1234')).resolves.toBeNull();
    await expect(unlockVault(vault, '')).resolves.toBeNull();
  });

  it('stores neither codes nor payload in plain text', async () => {
    const vault = await createTestVault();
    const serialized = JSON.stringify(vault);
    expect(serialized).not.toContain(TEST_USER_CODE);
    expect(serialized).not.toContain(TEST_ADMIN_CODE);
    expect(serialized).not.toContain(TEST_PAYLOAD.recipientName);
    expect(serialized).not.toContain(TEST_PAYLOAD.padlockCode);
  });

  it('ships a generated vault with one user and one admin entry', () => {
    expect(VAULT.iterations).toBeGreaterThanOrEqual(100_000);
    expect(VAULT.entries.map((entry) => entry.role).sort()).toEqual(['admin', 'user']);
  });
});

describe('encoding helpers', () => {
  it('round-trips hex', () => {
    const bytes = new Uint8Array([0, 15, 16, 255]);
    expect(bytesToHex(bytes)).toBe('000f10ff');
    expect(hexToBytes('000f10ff')).toEqual(bytes);
  });

  it('compares strings without early exit semantics', () => {
    expect(constantTimeEquals('abc', 'abc')).toBe(true);
    expect(constantTimeEquals('abc', 'abd')).toBe(false);
    expect(constantTimeEquals('abc', 'ab')).toBe(false);
  });
});

import { createVaultEntry, type Vault } from '../core/crypto/secretVault.ts';

/** Small, fast vault with dummy codes for tests. Never use real codes in tests. */
export const TEST_USER_CODE = '1111';
export const TEST_ADMIN_CODE = '99999999';
export const TEST_PAYLOAD = { recipientName: 'Anna', padlockCode: '4711' };

export async function createTestVault(): Promise<Vault> {
  const iterations = 1000;
  return {
    iterations,
    entries: [
      await createVaultEntry('user', TEST_USER_CODE, TEST_PAYLOAD, iterations),
      await createVaultEntry('admin', TEST_ADMIN_CODE, TEST_PAYLOAD, iterations),
    ],
  };
}

/**
 * Central, tweakable settings of the calendar.
 * Content (riddles, challenges) lives in src/content, not here.
 */
export const CALENDAR_CONFIG = {
  /** Year of the December the doors belong to. */
  year: 2026,
  /** Number of doors. */
  doorCount: 24,
  /** Waiting time after a failed challenge attempt. */
  retryCooldownMs: 10 * 60 * 1000,
  /** Namespace for everything the app writes into localStorage. */
  storageNamespace: 'adventsmeister',
} as const;

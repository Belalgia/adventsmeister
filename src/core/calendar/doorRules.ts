import type { AccessRole } from '../crypto/secretVault.ts';
import type { DoorProgress } from '../storage/progressSchema.ts';

/**
 * Pure rules about which door may be opened and how it is shown.
 * Everything takes "now" as a parameter so the rules are deterministic and testable.
 */

export type DoorVisualState = 'solved' | 'today' | 'open' | 'locked';

export interface CalendarRuleContext {
  now: Date;
  year: number;
  role: AccessRole;
}

/** Local midnight of the given December day. */
export function doorUnlockDate(year: number, doorNumber: number): Date {
  return new Date(year, 11, doorNumber, 0, 0, 0, 0);
}

export function isDoorReachable(doorNumber: number, context: CalendarRuleContext): boolean {
  if (context.role === 'admin') {
    return true;
  }
  return context.now.getTime() >= doorUnlockDate(context.year, doorNumber).getTime();
}

export function isToday(doorNumber: number, context: CalendarRuleContext): boolean {
  const { now, year } = context;
  return now.getFullYear() === year && now.getMonth() === 11 && now.getDate() === doorNumber;
}

export function doorVisualState(
  doorNumber: number,
  progress: DoorProgress,
  context: CalendarRuleContext,
): DoorVisualState {
  if (progress.challengeSolved) {
    return 'solved';
  }
  if (!isDoorReachable(doorNumber, context)) {
    return 'locked';
  }
  if (isToday(doorNumber, context)) {
    return 'today';
  }
  return 'open';
}

/** Milliseconds until a failed challenge may be retried. Zero means: retry allowed now. */
export function remainingCooldownMs(
  progress: DoorProgress,
  context: Pick<CalendarRuleContext, 'now' | 'role'>,
  cooldownMs: number,
): number {
  if (context.role === 'admin' || progress.lastFailedAt === null) {
    return 0;
  }
  const elapsed = context.now.getTime() - progress.lastFailedAt;
  return Math.max(0, cooldownMs - elapsed);
}

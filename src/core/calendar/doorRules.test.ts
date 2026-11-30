import { emptyDoorProgress } from '../storage/progressSchema.ts';
import { doorVisualState, isDoorReachable, isToday, remainingCooldownMs } from './doorRules.ts';

const YEAR = 2026;
const at = (month: number, day: number, hour = 12) => new Date(YEAR, month, day, hour);

describe('door rules', () => {
  it('opens a door from local midnight of its day', () => {
    const user = (now: Date) => ({ now, year: YEAR, role: 'user' as const });
    expect(isDoorReachable(5, user(new Date(YEAR, 11, 4, 23, 59)))).toBe(false);
    expect(isDoorReachable(5, user(new Date(YEAR, 11, 5, 0, 0)))).toBe(true);
    expect(isDoorReachable(24, user(at(11, 31)))).toBe(true);
    expect(isDoorReachable(1, user(at(10, 30)))).toBe(false);
  });

  it('lets the admin open every door at any time', () => {
    expect(isDoorReachable(24, { now: at(5, 1), year: YEAR, role: 'admin' })).toBe(true);
  });

  it('recognises today only in December of the configured year', () => {
    expect(isToday(4, { now: at(11, 4), year: YEAR, role: 'user' })).toBe(true);
    expect(isToday(4, { now: at(10, 4), year: YEAR, role: 'user' })).toBe(false);
    expect(isToday(4, { now: new Date(2027, 11, 4), year: YEAR, role: 'user' })).toBe(false);
  });

  it('derives the visual state', () => {
    const context = { now: at(11, 4), year: YEAR, role: 'user' as const };
    const open = emptyDoorProgress();
    expect(doorVisualState(1, { ...open, challengeSolved: true }, context)).toBe('solved');
    expect(doorVisualState(3, open, context)).toBe('open');
    expect(doorVisualState(4, open, context)).toBe('today');
    expect(doorVisualState(5, open, context)).toBe('locked');
  });

  it('shows no locks for the admin', () => {
    const context = { now: at(11, 4), year: YEAR, role: 'admin' as const };
    expect(doorVisualState(20, emptyDoorProgress(), context)).toBe('open');
  });

  it('computes the retry cooldown', () => {
    const progress = { ...emptyDoorProgress(), lastFailedAt: 1_000_000 };
    const cooldown = 10 * 60 * 1000;
    expect(remainingCooldownMs(progress, { now: new Date(1_000_000 + 60_000), role: 'user' }, cooldown)).toBe(540_000);
    expect(remainingCooldownMs(progress, { now: new Date(1_000_000 + cooldown + 1), role: 'user' }, cooldown)).toBe(0);
    expect(remainingCooldownMs(progress, { now: new Date(1_000_000), role: 'admin' }, cooldown)).toBe(0);
    expect(remainingCooldownMs(emptyDoorProgress(), { now: new Date(), role: 'user' }, cooldown)).toBe(0);
  });
});

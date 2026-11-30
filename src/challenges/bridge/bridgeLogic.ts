/**
 * Bridge and lantern: everybody has to cross a narrow bridge at night.
 * At most two cross together, always with the lantern, at the pace of the slower one.
 */

export type Side = 'start' | 'goal';

export interface BridgeState {
  /** Side of each walker, by index. */
  sides: Side[];
  lantern: Side;
  elapsed: number;
}

export function createBridge(walkerCount: number): BridgeState {
  return { sides: Array<Side>(walkerCount).fill('start'), lantern: 'start', elapsed: 0 };
}

export function canCross(state: BridgeState, walkers: readonly number[]): boolean {
  return (
    walkers.length >= 1 &&
    walkers.length <= 2 &&
    new Set(walkers).size === walkers.length &&
    walkers.every((walker) => state.sides[walker] === state.lantern)
  );
}

export function cross(state: BridgeState, walkers: readonly number[], times: readonly number[]): BridgeState {
  if (!canCross(state, walkers)) {
    return state;
  }
  const destination: Side = state.lantern === 'start' ? 'goal' : 'start';
  const duration = Math.max(...walkers.map((walker) => times[walker] ?? 0));
  return {
    sides: state.sides.map((side, index) => (walkers.includes(index) ? destination : side)),
    lantern: destination,
    elapsed: state.elapsed + duration,
  };
}

export function everyoneAcross(state: BridgeState): boolean {
  return state.sides.every((side) => side === 'goal');
}

/**
 * Fastest possible total time for everybody to cross (Dijkstra over all states).
 * Used by tests to prove that a level's limit is exactly reachable.
 */
export function fastestCrossing(times: readonly number[]): number {
  const startState = createBridge(times.length);
  const keyOf = (state: BridgeState) => `${state.sides.join(',')}|${state.lantern}`;
  const best = new Map<string, number>([[keyOf(startState), 0]]);
  const open: BridgeState[] = [startState];
  while (open.length > 0) {
    open.sort((a, b) => a.elapsed - b.elapsed);
    const current = open.shift() as BridgeState;
    if (everyoneAcross(current)) {
      return current.elapsed;
    }
    const here = current.sides.flatMap((side, walker) => (side === current.lantern ? [walker] : []));
    const groups = here.flatMap((first, index) => [[first], ...here.slice(index + 1).map((second) => [first, second])]);
    for (const group of groups) {
      const next = cross(current, group, times);
      const key = keyOf(next);
      if (next.elapsed < (best.get(key) ?? Number.POSITIVE_INFINITY)) {
        best.set(key, next.elapsed);
        open.push(next);
      }
    }
  }
  return Number.POSITIVE_INFINITY;
}

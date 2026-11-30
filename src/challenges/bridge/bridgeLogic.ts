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

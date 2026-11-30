/** Measuring puzzle with two jugs (die Glühwein-Krüge). */

export interface Jugs {
  small: number;
  large: number;
}

export interface JugCapacities {
  small: number;
  large: number;
}

export type JugAction = 'fillSmall' | 'fillLarge' | 'emptySmall' | 'emptyLarge' | 'pourSmallToLarge' | 'pourLargeToSmall';

export function applyJugAction(jugs: Jugs, capacities: JugCapacities, action: JugAction): Jugs {
  switch (action) {
    case 'fillSmall':
      return { ...jugs, small: capacities.small };
    case 'fillLarge':
      return { ...jugs, large: capacities.large };
    case 'emptySmall':
      return { ...jugs, small: 0 };
    case 'emptyLarge':
      return { ...jugs, large: 0 };
    case 'pourSmallToLarge': {
      const amount = Math.min(jugs.small, capacities.large - jugs.large);
      return { small: jugs.small - amount, large: jugs.large + amount };
    }
    case 'pourLargeToSmall': {
      const amount = Math.min(jugs.large, capacities.small - jugs.small);
      return { small: jugs.small + amount, large: jugs.large - amount };
    }
  }
}

export function reachesTarget(jugs: Jugs, target: number): boolean {
  return jugs.small === target || jugs.large === target;
}

/** Minimum number of actions to reach the target (breadth-first search), or -1 if impossible. */
export function minimumJugActions(capacities: JugCapacities, target: number): number {
  const actions: JugAction[] = ['fillSmall', 'fillLarge', 'emptySmall', 'emptyLarge', 'pourSmallToLarge', 'pourLargeToSmall'];
  const start: Jugs = { small: 0, large: 0 };
  const seen = new Set(['0,0']);
  let frontier = [start];
  for (let depth = 0; frontier.length > 0; depth += 1) {
    if (frontier.some((jugs) => reachesTarget(jugs, target))) {
      return depth;
    }
    const next: Jugs[] = [];
    frontier.forEach((jugs) => {
      actions.forEach((action) => {
        const result = applyJugAction(jugs, capacities, action);
        const id = `${result.small},${result.large}`;
        if (!seen.has(id)) {
          seen.add(id);
          next.push(result);
        }
      });
    });
    frontier = next;
  }
  return -1;
}

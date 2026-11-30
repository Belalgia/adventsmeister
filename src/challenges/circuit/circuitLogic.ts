/**
 * A tiny expression language for the "Schaltkreis" challenge, built from UND, ODER and NICHT.
 * Expressions are data, so the puzzle can be changed without touching the component.
 */

export type Expression =
  | { kind: 'switch'; name: string }
  | { kind: 'not'; operand: Expression }
  | { kind: 'and'; left: Expression; right: Expression }
  | { kind: 'or'; left: Expression; right: Expression };

export const sw = (name: string): Expression => ({ kind: 'switch', name });
export const not = (operand: Expression): Expression => ({ kind: 'not', operand });
export const and = (left: Expression, right: Expression): Expression => ({ kind: 'and', left, right });
export const or = (left: Expression, right: Expression): Expression => ({ kind: 'or', left, right });

export function evaluate(expression: Expression, switches: Readonly<Record<string, boolean>>): boolean {
  switch (expression.kind) {
    case 'switch':
      return switches[expression.name] ?? false;
    case 'not':
      return !evaluate(expression.operand, switches);
    case 'and':
      return evaluate(expression.left, switches) && evaluate(expression.right, switches);
    case 'or':
      return evaluate(expression.left, switches) || evaluate(expression.right, switches);
  }
}

export function describe(expression: Expression, nested = false): string {
  switch (expression.kind) {
    case 'switch':
      return expression.name;
    case 'not':
      return `NICHT ${describe(expression.operand, true)}`;
    case 'and':
    case 'or': {
      const operator = expression.kind === 'and' ? 'UND' : 'ODER';
      const text = `${describe(expression.left, true)} ${operator} ${describe(expression.right, true)}`;
      return nested ? `(${text})` : text;
    }
  }
}

/** All switch combinations that light every lamp. Used by tests to ensure exactly one solution. */
export function solutions(lamps: readonly Expression[], switchNames: readonly string[]): Record<string, boolean>[] {
  const result: Record<string, boolean>[] = [];
  const combinations = 2 ** switchNames.length;
  for (let mask = 0; mask < combinations; mask += 1) {
    const switches: Record<string, boolean> = {};
    switchNames.forEach((name, index) => {
      switches[name] = (mask & (1 << index)) !== 0;
    });
    if (lamps.every((lamp) => evaluate(lamp, switches))) {
      result.push(switches);
    }
  }
  return result;
}

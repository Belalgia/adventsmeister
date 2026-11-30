/** Value shown by a row of lamps with the given place values. */
export function lampValue(lampsOn: readonly boolean[], placeValues: readonly number[]): number {
  return placeValues.reduce((sum, value, index) => (lampsOn[index] ? sum + value : sum), 0);
}

/** Lamp states that display `target` with the given place values (largest first). */
export function lampsFor(target: number, placeValues: readonly number[]): boolean[] {
  let rest = target;
  return placeValues.map((value) => {
    if (rest >= value) {
      rest -= value;
      return true;
    }
    return false;
  });
}

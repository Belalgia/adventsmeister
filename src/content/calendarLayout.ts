/**
 * Visual arrangement of the calendar (validated target design):
 * 4 columns × 6 rows, door numbers shuffled in this fixed order, colours cycling red / pine / cream,
 * door 24 in black.
 */
export const DOOR_ORDER: readonly number[] = [
  7, 15, 3, 21, 11, 1, 18, 9, 24, 5, 13, 20, 2, 16, 10, 22, 6, 14, 19, 4, 23, 12, 8, 17,
];

export type DoorColor = 'red' | 'pine' | 'cream' | 'black';

const COLOR_CYCLE: readonly DoorColor[] = ['red', 'pine', 'cream'];

export function doorColor(doorNumber: number): DoorColor {
  if (doorNumber === 24) {
    return 'black';
  }
  const position = DOOR_ORDER.indexOf(doorNumber);
  return COLOR_CYCLE[position % COLOR_CYCLE.length] ?? 'red';
}

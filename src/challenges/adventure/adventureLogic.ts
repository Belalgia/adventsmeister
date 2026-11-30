/** Pure helpers of the door 24 adventure. */

/** Inserts the player's name for every `{name}` placeholder. */
export function personalize(text: string, name: string): string {
  return text.replaceAll('{name}', name);
}

/**
 * The part of the padlock code that station `index` reveals.
 * Each station gives one digit; if the code is longer than the number of stations,
 * the last station gives the rest, so no digit is ever lost.
 */
export function codePartOfStation(code: string, index: number, stationCount: number): string {
  if (index < stationCount - 1) {
    return code.charAt(index);
  }
  return code.slice(index);
}

/** Code parts shown on the map: revealed for finished stations, '?' for the others. */
export function revealedCodeParts(code: string, finishedStations: number, stationCount: number): string[] {
  return Array.from({ length: stationCount }, (_, index) =>
    index < finishedStations ? codePartOfStation(code, index, stationCount) : '?',
  );
}

export type StationStatus = 'done' | 'current' | 'locked';

export function stationStatus(index: number, finishedStations: number): StationStatus {
  if (index < finishedStations) {
    return 'done';
  }
  return index === finishedStations ? 'current' : 'locked';
}

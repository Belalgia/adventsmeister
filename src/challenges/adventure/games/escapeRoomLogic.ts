/**
 * Act 1, "Griesgrams Kerker": a small escape room.
 * The chest has three coloured dials. The shelf holds candles in the same colours; some burn, some do not.
 * A note under the rug says to count only what shines. The chest holds the key to the door.
 */

export interface CandleGroup {
  color: 'red' | 'green' | 'gold';
  /** The candles of this colour from left to right: '1' burns, '0' is out. */
  candles: string;
}

export function litCount(group: CandleGroup): number {
  return [...group.candles].filter((candle) => candle === '1').length;
}

export interface EscapeRoomLevel {
  candles: readonly CandleGroup[];
  note: string;
  /** Wrong chest codes allowed before the attempt is over. */
  maxWrongCodes: number;
}

/** The chest code: lit candles per colour, in the order of the dials (red, green, gold). */
export function chestCode(level: EscapeRoomLevel): string {
  return level.candles.map((group) => String(litCount(group))).join('');
}

export type Hotspot = 'rug' | 'shelf' | 'straw' | 'chest' | 'door';

export interface EscapeState {
  noteFound: boolean;
  keyFound: boolean;
  chestOpen: boolean;
  escaped: boolean;
  wrongCodes: number;
}

export const ESCAPE_START: EscapeState = { noteFound: false, keyFound: false, chestOpen: false, escaped: false, wrongCodes: 0 };

export function tryChestCode(level: EscapeRoomLevel, state: EscapeState, code: string): EscapeState {
  if (state.chestOpen) {
    return state;
  }
  if (code === chestCode(level)) {
    return { ...state, chestOpen: true, keyFound: true };
  }
  return { ...state, wrongCodes: state.wrongCodes + 1 };
}

export function tryDoor(state: EscapeState): EscapeState {
  return state.keyFound ? { ...state, escaped: true } : state;
}

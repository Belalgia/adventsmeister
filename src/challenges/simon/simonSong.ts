import { noteFrequency } from '../../services/sound/musicService.ts';
import type { SimonConfig, SimonSong } from './simonLogic.ts';

/**
 * "Morgen kommt der Weihnachtsmann" (melody: French folk song, 18th century, public domain).
 * The same tune the calendar plays on its start screen, so it may sound familiar.
 * Six bells: C D E F G A.
 */
const NOTES = ['C5', 'D5', 'E5', 'F5', 'G5', 'A5'] as const;
const MELODY = ['C5', 'C5', 'G5', 'G5', 'A5', 'A5', 'G5', 'F5', 'F5', 'E5', 'E5', 'D5', 'D5', 'C5'] as const;

export const MORGEN_KOMMT_SONG: SimonSong = {
  bellFrequencies: NOTES.map(noteFrequency),
  melody: MELODY.map((note) => NOTES.indexOf(note)),
};

/** Door 2: 10 rounds from 5 to 14 notes (the whole first line), 3 mistakes allowed. */
export const SONG_SIMON_CONFIG: SimonConfig = {
  buttonCount: NOTES.length,
  startLength: 5,
  finalLength: MELODY.length,
  maxMistakes: 3,
};

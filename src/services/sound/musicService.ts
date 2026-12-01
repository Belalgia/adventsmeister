import { useEffect } from 'react';
import { bell, getContext } from './audioEngine.ts';
import { isSoundEnabled, subscribeSoundSetting } from './soundSettings.ts';

/**
 * Background music, synthesized as a soft music box with the Web Audio API.
 *
 * Only melodies in the public domain are used (composers died long ago, melodies are traditional),
 * and the sound is generated here, so there is no recording whose rights could matter:
 * - "Morgen kommt der Weihnachtsmann" (Hoffmann von Fallersleben 1835, French folk melody of the 18th century)
 * - "Stille Nacht" (Franz Xaver Gruber, 1818)
 * - "Jingle Bells" (James Lord Pierpont, 1857)
 * - "We Wish You a Merry Christmas" (traditional English carol)
 * - "Joy to the World" (Lowell Mason after Händel, 1839), once, at the very end of the adventure
 * - "Deck the Halls" (Welsh traditional), after a solved challenge
 * - "Good King Wenceslas" (Piae Cantiones, 1582) and "O Tannenbaum" (traditional, 1824), in the challenges
 *
 * Exactly one track plays at a time. Screens request a track with `useMusic`; the mute switch
 * stops and restarts it. Music plays only while the app is visible: it stops when the app goes
 * to the background or the screen locks, and comes back when the app is opened again.
 */

/**
 * 'calendar', 'door', 'adventure', 'finale' and 'success' are fixed pieces. Challenges play a song that
 * changes from door to door: 'challenge-<song>' at normal speed, 'challenge-<song>-fast' for games
 * against the clock (see challengeTrack).
 */
export type MusicTrack = 'calendar' | 'door' | 'adventure' | 'finale' | 'success' | `challenge-${number}` | `challenge-${number}-fast`;

/** A note name like "G5" (or null for a rest) and its length in steps. */
type Step = readonly [note: string | null, steps: number];

interface Melody {
  /** Seconds per step. */
  stepSeconds: number;
  /** Loudness of one note; music stays well below the sound effects. */
  gain: number;
  /** Plays once and then stays silent (default: repeats). */
  once?: boolean;
  steps: readonly Step[];
}

const NOTE_OFFSETS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** "A4" → 440 Hz. Supports a sharp sign, e.g. "F#5". */
export function noteFrequency(note: string): number {
  const match = /^([A-G])(#?)(\d)$/.exec(note);
  if (!match) {
    throw new Error(`Invalid note "${note}".`);
  }
  const [, letter = 'C', sharp, octave = '4'] = match;
  const offset = NOTE_OFFSETS[letter] ?? 0;
  const midi = 12 * (Number(octave) + 1) + offset + (sharp ? 1 : 0);
  return 440 * 2 ** ((midi - 69) / 12);
}

/** Start screen: brisk and cheerful. 4/4, one step = one eighth note. */
const MORGEN_KOMMT: Melody = {
  stepSeconds: 0.15,
  gain: 0.04,
  steps: [
    ['C5', 2], ['C5', 2], ['G5', 2], ['G5', 2], ['A5', 2], ['A5', 2], ['G5', 4],
    ['F5', 2], ['F5', 2], ['E5', 2], ['E5', 2], ['D5', 2], ['D5', 2], ['C5', 4],
    ['G5', 2], ['G5', 2], ['F5', 2], ['F5', 2], ['E5', 2], ['E5', 2], ['D5', 4],
    ['G5', 2], ['G5', 2], ['F5', 2], ['F5', 2], ['E5', 2], ['E5', 2], ['D5', 4],
    ['C5', 2], ['C5', 2], ['G5', 2], ['G5', 2], ['A5', 2], ['A5', 2], ['G5', 4],
    ['F5', 2], ['F5', 2], ['E5', 2], ['E5', 2], ['D5', 2], ['D5', 2], ['C5', 4],
    [null, 8],
  ],
};

/** Inside a door, while the entry key is open: calm. 6/8, one step = one eighth note. */
const SILENT_NIGHT: Melody = {
  stepSeconds: 0.32,
  gain: 0.045,
  steps: [
    ['G5', 3], ['A5', 1], ['G5', 2], ['E5', 6],
    ['G5', 3], ['A5', 1], ['G5', 2], ['E5', 6],
    ['D6', 4], ['D6', 2], ['B5', 6],
    ['C6', 4], ['C6', 2], ['G5', 6],
    ['A5', 4], ['A5', 2], ['C6', 3], ['B5', 1], ['A5', 2],
    ['G5', 3], ['A5', 1], ['G5', 2], ['E5', 6],
    ['A5', 4], ['A5', 2], ['C6', 3], ['B5', 1], ['A5', 2],
    ['G5', 3], ['A5', 1], ['G5', 2], ['E5', 6],
    ['D6', 4], ['D6', 2], ['F6', 3], ['D6', 1], ['B5', 2],
    ['C6', 6], ['E6', 6],
    ['C6', 2], ['G5', 2], ['E5', 2], ['G5', 3], ['F5', 1], ['D5', 2],
    ['C5', 12],
    [null, 12],
  ],
};

/** Chorus, 4/4, one step = one eighth note. */
const JINGLE_BELLS: Melody = {
  stepSeconds: 0.17,
  gain: 0.035,
  steps: [
    ['E5', 2], ['E5', 2], ['E5', 4],
    ['E5', 2], ['E5', 2], ['E5', 4],
    ['E5', 2], ['G5', 2], ['C5', 3], ['D5', 1],
    ['E5', 8],
    ['F5', 2], ['F5', 2], ['F5', 3], ['F5', 1],
    ['F5', 2], ['E5', 2], ['E5', 2], ['E5', 1], ['E5', 1],
    ['E5', 2], ['D5', 2], ['D5', 2], ['E5', 2],
    ['D5', 4], ['G5', 4],
    ['E5', 2], ['E5', 2], ['E5', 4],
    ['E5', 2], ['E5', 2], ['E5', 4],
    ['E5', 2], ['G5', 2], ['C5', 3], ['D5', 1],
    ['E5', 8],
    ['F5', 2], ['F5', 2], ['F5', 3], ['F5', 1],
    ['F5', 2], ['E5', 2], ['E5', 2], ['E5', 1], ['E5', 1],
    ['G5', 2], ['G5', 2], ['F5', 2], ['D5', 2],
    ['C5', 8],
    [null, 8],
  ],
};

/** 3/4, one step = one eighth note. */
const WE_WISH_YOU: Melody = {
  stepSeconds: 0.2,
  gain: 0.04,
  steps: [
    ['G5', 2],
    ['C6', 2], ['C6', 1], ['D6', 1], ['C6', 1], ['B5', 1],
    ['A5', 2], ['A5', 2], ['A5', 2],
    ['D6', 2], ['D6', 1], ['E6', 1], ['D6', 1], ['C6', 1],
    ['B5', 2], ['G5', 2], ['G5', 2],
    ['E6', 2], ['E6', 1], ['F6', 1], ['E6', 1], ['D6', 1],
    ['C6', 2], ['A5', 2], ['G5', 1], ['G5', 1],
    ['A5', 2], ['D6', 2], ['B5', 2],
    ['C6', 6],
    [null, 8],
  ],
};

/** The finale: bright, heroic and only once. 2/4, one step = one eighth note. */
const JOY_TO_THE_WORLD: Melody = {
  stepSeconds: 0.2,
  gain: 0.06,
  once: true,
  steps: [
    ['C6', 4], ['B5', 3], ['A5', 1], ['G5', 6], ['F5', 2], ['E5', 4], ['D5', 4], ['C5', 6],
    ['G5', 2], ['A5', 6], ['A5', 2], ['B5', 6], ['B5', 2], ['C6', 12],
    ['C6', 2], ['C6', 2], ['B5', 2], ['A5', 2], ['G5', 2], ['G5', 3], ['F5', 1], ['E5', 2],
    ['C6', 2], ['C6', 2], ['B5', 2], ['A5', 2], ['G5', 2], ['G5', 3], ['F5', 1], ['E5', 2],
    ['E5', 2], ['E5', 2], ['E5', 2], ['E5', 2], ['E5', 1], ['F5', 1], ['G5', 6],
    ['F5', 1], ['E5', 1], ['D5', 2], ['D5', 2], ['D5', 2], ['D5', 1], ['E5', 1], ['F5', 6],
    ['E5', 1], ['D5', 1], ['C5', 2], ['C6', 4], ['A5', 2], ['G5', 3], ['F5', 1], ['E5', 2], ['F5', 2], ['E5', 4], ['D5', 4], ['C5', 12],
  ],
};

/** After a solved challenge, until the way back to the calendar. 4/4, one step = one eighth note. */
const DECK_THE_HALLS: Melody = {
  stepSeconds: 0.16,
  gain: 0.045,
  steps: [
    ['G5', 3], ['F5', 1], ['E5', 2], ['D5', 2], ['C5', 2], ['D5', 2], ['E5', 2], ['C5', 2],
    ['D5', 1], ['E5', 1], ['F5', 1], ['D5', 1], ['E5', 3], ['D5', 1], ['C5', 2], ['B4', 2], ['C5', 4],
    ['G5', 3], ['F5', 1], ['E5', 2], ['D5', 2], ['C5', 2], ['D5', 2], ['E5', 2], ['C5', 2],
    ['D5', 1], ['E5', 1], ['F5', 1], ['D5', 1], ['E5', 3], ['D5', 1], ['C5', 2], ['B4', 2], ['C5', 4],
    [null, 8],
  ],
};

/** A challenge song. 4/4, one step = one eighth note. */
const GOOD_KING_WENCESLAS: Melody = {
  stepSeconds: 0.2,
  gain: 0.04,
  steps: [
    ['G5', 2], ['G5', 2], ['G5', 2], ['A5', 2], ['G5', 2], ['G5', 2], ['D5', 4],
    ['E5', 2], ['D5', 2], ['E5', 2], ['F#5', 2], ['G5', 4], ['G5', 4],
    ['G5', 2], ['G5', 2], ['G5', 2], ['A5', 2], ['G5', 2], ['G5', 2], ['D5', 4],
    ['E5', 2], ['D5', 2], ['E5', 2], ['F#5', 2], ['G5', 4], ['G5', 4],
    [null, 8],
  ],
};

/** A challenge song. 3/4, one step = one eighth note. */
const O_TANNENBAUM: Melody = {
  stepSeconds: 0.2,
  gain: 0.04,
  steps: [
    ['D5', 2], ['G5', 3], ['G5', 1], ['G5', 4], ['A5', 2], ['B5', 3], ['B5', 1], ['B5', 4],
    ['B5', 2], ['A5', 2], ['B5', 2], ['C6', 4], ['F#5', 2], ['A5', 4], ['G5', 2],
    [null, 6],
  ],
};

/** The songs of the challenges, in the order the doors use them. */
const CHALLENGE_SONGS: readonly Melody[] = [JINGLE_BELLS, GOOD_KING_WENCESLAS, O_TANNENBAUM, DECK_THE_HALLS];

/** Games against the clock play their song this much faster. */
const FAST_TEMPO = 0.72;

/** The challenge song of a door: neighbouring doors never share one; `fast` for timed games. */
export function challengeTrack(doorNumber: number, fast: boolean): MusicTrack {
  const song = (doorNumber - 1) % CHALLENGE_SONGS.length;
  return fast ? `challenge-${song}-fast` : `challenge-${song}`;
}

function melodyOf(track: MusicTrack): Melody | undefined {
  const challenge = /^challenge-(\d+)(-fast)?$/.exec(track);
  if (challenge) {
    const song = CHALLENGE_SONGS[Number(challenge[1])];
    return song && challenge[2] ? { ...song, stepSeconds: song.stepSeconds * FAST_TEMPO } : song;
  }
  return FIXED_MELODIES[track as keyof typeof FIXED_MELODIES];
}

const FIXED_MELODIES = {
  calendar: MORGEN_KOMMT,
  door: SILENT_NIGHT,
  adventure: WE_WISH_YOU,
  finale: JOY_TO_THE_WORLD,
  success: DECK_THE_HALLS,
} as const;

const LOOKAHEAD_SECONDS = 0.8;
const SCHEDULER_INTERVAL_MS = 200;
const FADE_SECONDS = 0.4;

interface Playback {
  track: MusicTrack;
  bus: GainNode;
  timer: number;
}

let requested: MusicTrack | null = null;
let playback: Playback | null = null;

function stopPlayback(): void {
  if (!playback) {
    return;
  }
  const { bus, timer } = playback;
  window.clearInterval(timer);
  try {
    const audio = bus.context;
    bus.gain.setValueAtTime(bus.gain.value, audio.currentTime);
    bus.gain.linearRampToValueAtTime(0, audio.currentTime + FADE_SECONDS);
    window.setTimeout(() => bus.disconnect(), FADE_SECONDS * 1000 + 100);
  } catch {
    // Already gone.
  }
  playback = null;
}

function startPlayback(track: MusicTrack): void {
  const audio = getContext();
  if (!audio) {
    return;
  }
  const melody = melodyOf(track);
  if (!melody) {
    return;
  }
  const bus = audio.createGain();
  bus.gain.value = 1;
  bus.connect(audio.destination);

  let stepIndex = 0;
  let nextNoteTime = audio.currentTime + 0.3;

  const schedule = () => {
    while (nextNoteTime < audio.currentTime + LOOKAHEAD_SECONDS) {
      const step = melody.steps[stepIndex];
      if (!step) {
        if (melody.once) {
          return;
        }
        stepIndex = 0;
        continue;
      }
      const [note, length] = step;
      if (note !== null) {
        bell(audio, noteFrequency(note), nextNoteTime - audio.currentTime, melody.gain, bus);
      }
      nextNoteTime += length * melody.stepSeconds;
      stepIndex = melody.once ? stepIndex + 1 : (stepIndex + 1) % melody.steps.length;
    }
  };

  schedule();
  playback = { track, bus, timer: window.setInterval(schedule, SCHEDULER_INTERVAL_MS) };
}

/** Brings the actual playback in line with the requested track and the mute switch. */
function isAppVisible(): boolean {
  return typeof document === 'undefined' || document.visibilityState !== 'hidden';
}

function reconcile(): void {
  const wanted = isSoundEnabled() && isAppVisible() ? requested : null;
  if (playback?.track === wanted) {
    return;
  }
  stopPlayback();
  if (wanted) {
    try {
      startPlayback(wanted);
    } catch {
      // Music is decoration. A failing audio stack must never break the game.
    }
  }
}

export function requestMusic(track: MusicTrack | null): void {
  requested = track;
  reconcile();
}

subscribeSoundSetting(reconcile);
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', reconcile);
}

/**
 * Plays `track` while the calling screen is shown (null = silence).
 * `undefined` leaves the music alone, for a screen that hands the choice to a child screen.
 */
export function useMusic(track: MusicTrack | null | undefined): void {
  useEffect(() => {
    if (track !== undefined) {
      requestMusic(track);
    }
  }, [track]);
}

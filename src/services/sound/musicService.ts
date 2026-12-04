import { useEffect } from 'react';
import { bell, getContext, tone } from './audioEngine.ts';
import { createConcertHall, scheduleCelebration, scheduleMainPart } from './orchestra.ts';
import { isSoundEnabled, subscribeSoundSetting } from './soundSettings.ts';

/**
 * Background music, synthesized as a soft music box with the Web Audio API.
 *
 * Only melodies in the public domain are used (composers died long ago, melodies are traditional),
 * and the sound is generated here, so there is no recording whose rights could matter:
 * - "Jingle Bells" (James Lord Pierpont, 1857)
 * - "We Wish You a Merry Christmas" (traditional English carol)
 * - "Joy to the World" (Lowell Mason after Händel, 1839), once, at the very end of the adventure
 * - "Deck the Halls" (Welsh traditional), after a solved challenge
 * - "Good King Wenceslas" (Piae Cantiones, 1582) and "O Tannenbaum" (traditional, 1824), in the challenges
 * - "We Wish You a Merry Christmas" again as an orchestral piece on the calendar once door 24 is solved (see orchestra.ts)
 *
 * Exactly one track plays at a time. Screens request a track with `useMusic`; the mute switch
 * stops and restarts it. Music plays only while the app is visible: it stops when the app goes
 * to the background or the screen locks, and comes back when the app is opened again.
 */

/**
 * 'calendar', 'adventure', 'finale' and 'success' are fixed pieces. 'calendar-quiet' is the calendar music,
 * softer, in front of a door: the same piece keeps playing, only the volume goes down.
 * 'celebration' replaces the calendar music once door 24 is solved, 'celebration-quiet' is its softer twin.
 * Challenges play a song that changes from door to door: 'challenge-<song>' at normal speed,
 * 'challenge-<song>-fast' for games against the clock (see challengeTrack).
 */
export type MusicTrack =
  | 'calendar'
  | 'calendar-quiet'
  | 'celebration'
  | 'celebration-quiet'
  | 'adventure'
  | 'finale'
  | 'success'
  | `challenge-${number}`
  | `challenge-${number}-fast`;

/** A note name like "G5" (or null for a rest) and its length in steps. */
type Step = readonly [note: string | null, steps: number];

interface Melody {
  /** Seconds per step. */
  stepSeconds: number;
  /** Loudness of one note; music stays well below the sound effects. */
  gain: number;
  /** Plays once and then stays silent (default: repeats). */
  once?: boolean;
  /** 'bell': soft music box (default). 'pluck': short and bright, for lively pieces. */
  instrument?: 'bell' | 'pluck';
  /** Sleigh bells on every beat (every second step). */
  shaker?: boolean;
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

/** Start screen: the chorus, bright and lively with sleigh bells. 4/4, one step = one eighth note. */
const JINGLE_BELLS: Melody = {
  stepSeconds: 0.14,
  gain: 0.05,
  instrument: 'pluck',
  shaker: true,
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
  stepSeconds: 0.14,
  gain: 0.05,
  instrument: 'pluck',
  shaker: true,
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
const CHALLENGE_SONGS: readonly Melody[] = [GOOD_KING_WENCESLAS, O_TANNENBAUM, WE_WISH_YOU];

/** Games against the clock play their song this much faster. */
const FAST_TEMPO = 0.72;

/** The challenge song of a door: neighbouring doors never share one; `fast` for timed games. */
export function challengeTrack(doorNumber: number, fast: boolean): MusicTrack {
  const song = (doorNumber - 1) % CHALLENGE_SONGS.length;
  return fast ? `challenge-${song}-fast` : `challenge-${song}`;
}

/** The calendar's music: the orchestral celebration once door 24 is solved; `quiet` in front of a door. */
export function calendarTrack(finished: boolean, quiet: boolean): MusicTrack {
  if (finished) {
    return quiet ? 'celebration-quiet' : 'celebration';
  }
  return quiet ? 'calendar-quiet' : 'calendar';
}

const QUIET_SUFFIX = '-quiet';

/** The piece behind a track: a quiet track plays the same piece as its loud twin. */
function pieceOf(track: MusicTrack): string {
  return track.endsWith(QUIET_SUFFIX) ? track.slice(0, -QUIET_SUFFIX.length) : track;
}

/** Volume of a track compared to its piece at full volume. */
function volumeOf(track: MusicTrack): number {
  return track.endsWith(QUIET_SUFFIX) ? 0.35 : 1;
}

function melodyOf(track: MusicTrack): Melody | undefined {
  const challenge = /^challenge-(\d+)(-fast)?$/.exec(track);
  if (challenge) {
    const song = CHALLENGE_SONGS[Number(challenge[1])];
    return song && challenge[2] ? { ...song, stepSeconds: song.stepSeconds * FAST_TEMPO } : song;
  }
  return FIXED_MELODIES[pieceOf(track) as keyof typeof FIXED_MELODIES];
}

const FIXED_MELODIES = {
  calendar: JINGLE_BELLS,
  adventure: WE_WISH_YOU,
  finale: JOY_TO_THE_WORLD,
  success: DECK_THE_HALLS,
} as const;

const LOOKAHEAD_SECONDS = 0.8;
const SCHEDULER_INTERVAL_MS = 200;
const FADE_SECONDS = 0.4;

interface Playback {
  track: MusicTrack;
  /** The piece that plays; the calendar piece keeps playing when only its volume changes. */
  piece: string;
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

function playNote(audio: AudioContext, melody: Melody, frequency: number, start: number, bus: GainNode): void {
  if (melody.instrument === 'pluck') {
    tone(audio, { frequency, start, duration: 0.28, type: 'triangle', gain: melody.gain, destination: bus });
    tone(audio, { frequency: frequency * 2, start, duration: 0.12, gain: melody.gain * 0.35, destination: bus });
    return;
  }
  bell(audio, frequency, start, melody.gain, bus);
}

/** A short shake of sleigh bells: a few tiny bright clicks. */
function sleighBells(audio: AudioContext, start: number, bus: GainNode): void {
  [0, 0.035, 0.07].forEach((offset) =>
    tone(audio, { frequency: 3600 + offset * 4000, start: start + offset, duration: 0.05, type: 'square', gain: 0.006, destination: bus }),
  );
}

/** How far ahead the next round of the main part is scheduled. */
const THEME_LOOKAHEAD_SECONDS = 2;

/**
 * The full celebration (opening, jackpot, fanfare, ending) plays once per app start. Afterwards, also
 * when the calendar comes back after a challenge, only the main part loops.
 */
let celebrationIntroPlayed = false;

/**
 * The orchestral celebration: the whole piece is scheduled at once, then the main part (gentle verse and
 * full orchestra verse) loops seamlessly for as long as the calendar is shown.
 */
function startCelebration(audio: AudioContext, track: MusicTrack): void {
  const bus = audio.createGain();
  bus.gain.value = volumeOf(track);
  bus.connect(audio.destination);

  // Full volume: the celebration is the big moment; the phone's own volume decides how loud it is.
  const hall = createConcertHall(audio, bus);

  const start = audio.currentTime + 0.3;
  let nextThemeAt = celebrationIntroPlayed ? start : scheduleCelebration(audio, hall, start);
  celebrationIntroPlayed = true;

  const schedule = () => {
    if (audio.currentTime + THEME_LOOKAHEAD_SECONDS < nextThemeAt) {
      return;
    }
    nextThemeAt = scheduleMainPart(audio, hall, nextThemeAt);
  };

  schedule();
  playback = { track, piece: pieceOf(track), bus, timer: window.setInterval(schedule, SCHEDULER_INTERVAL_MS) };
}

function startPlayback(track: MusicTrack): void {
  const audio = getContext();
  if (!audio) {
    return;
  }
  if (pieceOf(track) === 'celebration') {
    startCelebration(audio, track);
    return;
  }
  const melody = melodyOf(track);
  if (!melody) {
    return;
  }
  const bus = audio.createGain();
  bus.gain.value = volumeOf(track);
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
      const start = nextNoteTime - audio.currentTime;
      if (note !== null) {
        playNote(audio, melody, noteFrequency(note), start, bus);
      }
      if (melody.shaker) {
        for (let beat = 0; beat < length; beat += 2) {
          sleighBells(audio, start + beat * melody.stepSeconds, bus);
        }
      }
      nextNoteTime += length * melody.stepSeconds;
      stepIndex = melody.once ? stepIndex + 1 : (stepIndex + 1) % melody.steps.length;
    }
  };

  schedule();
  playback = { track, piece: pieceOf(track), bus, timer: window.setInterval(schedule, SCHEDULER_INTERVAL_MS) };
}

function isAppVisible(): boolean {
  return typeof document === 'undefined' || document.visibilityState !== 'hidden';
}

/** The volume the running piece should have right now: muted means silent, not stopped. */
function applyVolume(current: Playback, audible: boolean): void {
  const { bus } = current;
  bus.gain.setTargetAtTime(audible ? volumeOf(current.track) : 0, bus.context.currentTime, 0.25);
}

/**
 * Brings the actual playback in line with the requested track and the mute switch.
 * The mute switch only silences: the piece keeps running and is heard again where it is now.
 * A hidden app stops the music completely.
 */
function reconcile(): void {
  const wanted = isAppVisible() ? requested : null;
  const audible = isSoundEnabled();
  if (playback && wanted && playback.piece === pieceOf(wanted)) {
    // Same piece (also calendar ↔ in front of a door, or mute on/off): keep playing, only change the volume.
    playback = { ...playback, track: wanted };
    applyVolume(playback, audible);
    return;
  }
  stopPlayback();
  if (wanted && audible) {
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

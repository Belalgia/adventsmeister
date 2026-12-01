import { bell, getContext, noiseBurst, tone } from './audioEngine.ts';
import { isSoundEnabled } from './soundSettings.ts';

/**
 * All sound effects are synthesized with the Web Audio API.
 * No audio files means: no licensing questions, nothing to download, works offline.
 * Every effect respects the mute switch (see soundSettings.ts).
 */

export type SoundEffect =
  | 'accessGranted'
  | 'lockedRattle'
  | 'wrongKey'
  | 'unlock'
  | 'doorCreak'
  | 'challengeWon'
  | 'fragmentSparkle'
  | 'tap'
  | 'fail'
  | 'fanfare';

const EFFECTS: Record<SoundEffect, (audio: AudioContext) => void> = {
  accessGranted: (audio) => {
    noiseBurst(audio, 0, 0.08, 0.3, 2500);
    bell(audio, 1318.5, 0.12);
    bell(audio, 1568, 0.3);
  },
  lockedRattle: (audio) => {
    [0, 0.07, 0.14, 0.21].forEach((start) => noiseBurst(audio, start, 0.05, 0.35, 700));
  },
  wrongKey: (audio) => {
    [0, 0.09].forEach((start) => noiseBurst(audio, start, 0.06, 0.4, 1600));
  },
  unlock: (audio) => {
    noiseBurst(audio, 0, 0.05, 0.4, 3000);
    tone(audio, { frequency: 1760, start: 0.06, duration: 0.7, gain: 0.12 });
    tone(audio, { frequency: 2637, start: 0.12, duration: 0.6, gain: 0.08 });
  },
  doorCreak: (audio) => {
    tone(audio, { frequency: 140, endFrequency: 95, start: 0, duration: 0.55, type: 'sawtooth', gain: 0.05 });
    tone(audio, { frequency: 210, endFrequency: 160, start: 0.05, duration: 0.45, type: 'sawtooth', gain: 0.03 });
  },
  challengeWon: (audio) => {
    [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => bell(audio, frequency, index * 0.12, 0.14));
  },
  fragmentSparkle: (audio) => {
    [2093, 2637, 3136, 2349, 2793].forEach((frequency, index) =>
      tone(audio, { frequency, start: index * 0.06, duration: 0.35, gain: 0.06 }),
    );
  },
  tap: (audio) => {
    tone(audio, { frequency: 880, start: 0, duration: 0.06, type: 'triangle', gain: 0.06 });
  },
  /** The start of the adventure: a short, rising brass-like call. */
  fanfare: (audio) => {
    const notes: [number, number, number][] = [
      [392, 0, 0.18],
      [523.25, 0.18, 0.18],
      [659.25, 0.36, 0.18],
      [783.99, 0.54, 0.7],
    ];
    notes.forEach(([frequency, start, duration]) => {
      tone(audio, { frequency, start, duration, type: 'sawtooth', gain: 0.05 });
      tone(audio, { frequency: frequency * 2, start, duration, type: 'triangle', gain: 0.04 });
    });
    bell(audio, 1567.98, 0.54, 0.1);
  },
  fail: (audio) => {
    tone(audio, { frequency: 392, endFrequency: 260, start: 0, duration: 0.5, type: 'triangle', gain: 0.12 });
  },
};

export function playSound(effect: SoundEffect): void {
  if (!isSoundEnabled()) {
    return;
  }
  try {
    const audio = getContext();
    if (audio) {
      EFFECTS[effect](audio);
    }
  } catch {
    // Sound is decoration. A failing audio stack must never break the game.
  }
}

/** Plays a single bell note; used by musical challenges. */
export function playBell(frequency: number): void {
  if (!isSoundEnabled()) {
    return;
  }
  try {
    const audio = getContext();
    if (audio) {
      bell(audio, frequency, 0);
    }
  } catch {
    // See playSound.
  }
}

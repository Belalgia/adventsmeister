/**
 * All sound effects are synthesized with the Web Audio API.
 * No audio files means: no licensing questions, nothing to download, works offline.
 *
 * Browsers (iOS in particular) only allow audio after a user gesture. The first call of
 * any play function happens inside a tap handler, which creates and resumes the context.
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
  | 'fail';

type AudioContextConstructor = typeof AudioContext;

let context: AudioContext | null = null;

function getContext(): AudioContext | null {
  const Constructor: AudioContextConstructor | undefined =
    globalThis.AudioContext ??
    (globalThis as unknown as { webkitAudioContext?: AudioContextConstructor }).webkitAudioContext;
  if (!Constructor) {
    return null;
  }
  if (!context) {
    context = new Constructor();
  }
  if (context.state === 'suspended') {
    void context.resume();
  }
  return context;
}

interface ToneOptions {
  frequency: number;
  start: number;
  duration: number;
  type?: OscillatorType;
  gain?: number;
  endFrequency?: number;
}

function tone(audio: AudioContext, options: ToneOptions): void {
  const { frequency, start, duration, type = 'sine', gain = 0.2, endFrequency } = options;
  const oscillator = audio.createOscillator();
  const envelope = audio.createGain();
  const startAt = audio.currentTime + start;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startAt);
  if (endFrequency !== undefined) {
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startAt + duration);
  }
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(gain, startAt + 0.01);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  oscillator.connect(envelope).connect(audio.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.05);
}

/** A bell: fundamental plus inharmonic partials with a long decay. */
function bell(audio: AudioContext, frequency: number, start: number, gain = 0.16): void {
  tone(audio, { frequency, start, duration: 1.2, gain });
  tone(audio, { frequency: frequency * 2.76, start, duration: 0.6, gain: gain * 0.35 });
  tone(audio, { frequency: frequency * 5.4, start, duration: 0.3, gain: gain * 0.15 });
}

function noiseBurst(audio: AudioContext, start: number, duration: number, gain: number, filterFrequency: number): void {
  const sampleCount = Math.floor(audio.sampleRate * duration);
  const buffer = audio.createBuffer(1, sampleCount, audio.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let index = 0; index < sampleCount; index += 1) {
    channel[index] = (Math.random() * 2 - 1) * (1 - index / sampleCount);
  }
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const envelope = audio.createGain();
  source.buffer = buffer;
  filter.type = 'lowpass';
  filter.frequency.value = filterFrequency;
  envelope.gain.value = gain;
  source.connect(filter).connect(envelope).connect(audio.destination);
  source.start(audio.currentTime + start);
}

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
  fail: (audio) => {
    tone(audio, { frequency: 392, endFrequency: 260, start: 0, duration: 0.5, type: 'triangle', gain: 0.12 });
  },
};

export function playSound(effect: SoundEffect): void {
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
  try {
    const audio = getContext();
    if (audio) {
      bell(audio, frequency, 0);
    }
  } catch {
    // See playSound.
  }
}

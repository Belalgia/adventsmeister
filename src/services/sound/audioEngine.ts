/**
 * Low-level Web Audio helpers shared by sound effects and music.
 *
 * Browsers (iOS in particular) only allow audio after a user gesture. The context is created
 * lazily and resumed on every use; `unlockAudioOnFirstGesture` additionally resumes it on the
 * first tap anywhere, so music requested before any tap starts as soon as the player touches the screen.
 */

type AudioContextConstructor = typeof AudioContext;

let context: AudioContext | null = null;

export function getContext(): AudioContext | null {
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

export interface ToneOptions {
  frequency: number;
  start: number;
  duration: number;
  type?: OscillatorType;
  gain?: number;
  endFrequency?: number;
  /** Where the tone goes; defaults to the speakers. Music routes through its own gain node. */
  destination?: AudioNode;
}

export function tone(audio: AudioContext, options: ToneOptions): void {
  const { frequency, start, duration, type = 'sine', gain = 0.2, endFrequency, destination } = options;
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

  oscillator.connect(envelope).connect(destination ?? audio.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.05);
}

/**
 * A bell: fundamental plus inharmonic partials with a long decay.
 * `start` is relative to now in seconds.
 */
export function bell(audio: AudioContext, frequency: number, start: number, gain = 0.16, destination?: AudioNode): void {
  tone(audio, { frequency, start, duration: 1.2, gain, destination });
  tone(audio, { frequency: frequency * 2.76, start, duration: 0.6, gain: gain * 0.35, destination });
  tone(audio, { frequency: frequency * 5.4, start, duration: 0.3, gain: gain * 0.15, destination });
}

export function noiseBurst(audio: AudioContext, start: number, duration: number, gain: number, filterFrequency: number): void {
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

/** Resumes a suspended audio context on the first touch, click or key press. */
export function unlockAudioOnFirstGesture(target: Pick<Window, 'addEventListener' | 'removeEventListener'> = window): void {
  const unlock = () => {
    try {
      getContext();
    } catch {
      // Audio is decoration only.
    }
    target.removeEventListener('pointerdown', unlock);
    target.removeEventListener('keydown', unlock);
  };
  target.addEventListener('pointerdown', unlock);
  target.addEventListener('keydown', unlock);
}

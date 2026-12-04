/**
 * A small synthesized orchestra for the calendar after door 24: "We Wish You a Merry Christmas"
 * (traditional English carol) with strings, brass, glockenspiel, bass, timpani and cymbals.
 *
 * Every instrument is generated with the Web Audio API, there is no recording.
 * All times are absolute AudioContext times in seconds.
 */

type Step = readonly [note: string, eighths: number];

/** One bar: a chord and its bass note, or two half bars with one chord each. */
type Bar =
  | { chord: readonly string[]; bass: string }
  | { halves: readonly [{ chord: readonly string[]; bass: string }, { chord: readonly string[]; bass: string }] };

const NOTE_OFFSETS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** The tune in C major, 3/4, one step = one eighth note. */
const MELODY: readonly Step[] = [
  ['G5', 2],
  ['C6', 2], ['C6', 1], ['D6', 1], ['C6', 1], ['B5', 1],
  ['A5', 2], ['A5', 2], ['A5', 2],
  ['D6', 2], ['D6', 1], ['E6', 1], ['D6', 1], ['C6', 1],
  ['B5', 2], ['G5', 2], ['G5', 2],
  ['E6', 2], ['E6', 1], ['F6', 1], ['E6', 1], ['D6', 1],
  ['C6', 2], ['A5', 2], ['G5', 1], ['G5', 1],
  ['A5', 2], ['D6', 2], ['B5', 2],
  ['C6', 6],
];

/** The harmony, one entry per bar, starting after the two-eighth pickup. */
const BARS: readonly Bar[] = [
  { chord: ['C4', 'E4', 'G4'], bass: 'C3' },
  { chord: ['C4', 'F4', 'A4'], bass: 'F2' },
  { chord: ['D4', 'F#4', 'A4'], bass: 'D3' },
  { chord: ['D4', 'G4', 'B4'], bass: 'G2' },
  { chord: ['E4', 'G#4', 'B4'], bass: 'E3' },
  { chord: ['C4', 'E4', 'A4'], bass: 'A2' },
  {
    halves: [
      { chord: ['C4', 'F4', 'A4'], bass: 'F2' },
      { chord: ['D4', 'G4', 'B4'], bass: 'G2' },
    ],
  },
  { chord: ['C4', 'E4', 'G4'], bass: 'C3' },
];

const EIGHTH = 0.24;
const BAR = 6 * EIGHTH;
const PICKUP = 2 * EIGHTH;

/** "A4" → 440 Hz, with an optional sharp sign ("F#4"). */
function frequencyOf(note: string): number {
  const match = /^([A-G])(#?)(\d)$/.exec(note);
  if (!match) {
    throw new Error(`Invalid note "${note}".`);
  }
  const [, letter = 'C', sharp, octave = '4'] = match;
  const midi = 12 * (Number(octave) + 1) + (NOTE_OFFSETS[letter] ?? 0) + (sharp ? 1 : 0);
  return 440 * 2 ** ((midi - 69) / 12);
}

/** The same note `octaves` octaves higher (or lower for a negative number). */
function shiftOctave(note: string, octaves: number): string {
  return note.replace(/\d$/, (digit) => String(Number(digit) + octaves));
}

/** Attack, hold and release on a gain node. Exponential ramps cannot start at 0, hence 0.0001. */
function applyEnvelope(gain: GainNode, start: number, attack: number, peak: number, hold: number, release: number): void {
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + attack);
  gain.gain.setValueAtTime(peak, start + attack + hold);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + attack + hold + release);
}

function noiseBuffer(audio: BaseAudioContext, seconds: number): AudioBuffer {
  const buffer = audio.createBuffer(1, Math.floor(audio.sampleRate * seconds), audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    data[index] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * The hall the orchestra plays in: a compressor and a generated reverb (decaying noise as impulse response).
 * Returns the input every instrument connects to.
 */
export function createConcertHall(audio: BaseAudioContext, destination: AudioNode): GainNode {
  const input = audio.createGain();
  input.gain.value = 0.9;

  const compressor = audio.createDynamicsCompressor();
  compressor.threshold.value = -16;
  compressor.ratio.value = 3;

  const reverb = audio.createConvolver();
  const length = Math.floor(audio.sampleRate * 2.4);
  const impulse = audio.createBuffer(2, length, audio.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let index = 0; index < length; index += 1) {
      data[index] = (Math.random() * 2 - 1) * (1 - index / length) ** 2.6;
    }
  }
  reverb.buffer = impulse;

  const wet = audio.createGain();
  wet.gain.value = 0.32;

  input.connect(compressor);
  input.connect(reverb);
  reverb.connect(wet);
  wet.connect(compressor);
  compressor.connect(destination);
  return input;
}

/** A string section: three slightly detuned saw waves per note, softened by a lowpass filter. */
function strings(audio: BaseAudioContext, out: AudioNode, notes: readonly string[], start: number, duration: number, peak = 0.05): void {
  notes.forEach((note) => {
    [-7, 0, 7].forEach((detune) => {
      const oscillator = audio.createOscillator();
      oscillator.type = 'sawtooth';
      oscillator.frequency.value = frequencyOf(note);
      oscillator.detune.value = detune;

      const filter = audio.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1700;

      const gain = audio.createGain();
      applyEnvelope(gain, start, 0.35, peak / 3, Math.max(0, duration - 0.35), 0.6);

      oscillator.connect(filter).connect(gain).connect(out);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.7);
    });
  });
}

/** Brass: saw plus square with a filter that opens on the attack, like a horn's blare. */
function brass(audio: BaseAudioContext, out: AudioNode, note: string, start: number, duration: number, peak = 0.09): void {
  const layers: readonly { type: OscillatorType; detune: number; level: number }[] = [
    { type: 'sawtooth', detune: 0, level: 1 },
    { type: 'square', detune: 5, level: 0.4 },
  ];
  layers.forEach((layer) => {
    const oscillator = audio.createOscillator();
    oscillator.type = layer.type;
    oscillator.frequency.value = frequencyOf(note);
    oscillator.detune.value = layer.detune;

    const filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(500, start);
    filter.frequency.exponentialRampToValueAtTime(2600, start + 0.06);
    filter.frequency.exponentialRampToValueAtTime(1300, start + 0.3);

    const gain = audio.createGain();
    applyEnvelope(gain, start, 0.04, peak * layer.level, Math.max(0, duration - 0.12), 0.18);

    oscillator.connect(filter).connect(gain).connect(out);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.3);
  });
}

/** Glockenspiel: a struck bar, fundamental plus two inharmonic partials that die away quickly. */
function glockenspiel(audio: BaseAudioContext, out: AudioNode, note: string, start: number, peak = 0.07): void {
  const partials: readonly { ratio: number; level: number; decay: number }[] = [
    { ratio: 1, level: 1, decay: 1.6 },
    { ratio: 2.76, level: 0.35, decay: 0.7 },
    { ratio: 5.4, level: 0.15, decay: 0.35 },
  ];
  partials.forEach((partial) => {
    const oscillator = audio.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.value = frequencyOf(note) * partial.ratio;

    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak * partial.level, start + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + partial.decay);

    oscillator.connect(gain).connect(out);
    oscillator.start(start);
    oscillator.stop(start + partial.decay + 0.05);
  });
}

function bass(audio: BaseAudioContext, out: AudioNode, note: string, start: number, duration: number, peak = 0.12): void {
  const oscillator = audio.createOscillator();
  oscillator.type = 'triangle';
  oscillator.frequency.value = frequencyOf(note);

  const gain = audio.createGain();
  applyEnvelope(gain, start, 0.02, peak, Math.max(0, duration - 0.15), 0.2);

  oscillator.connect(gain).connect(out);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.3);
}

/** One timpani stroke: a sine whose pitch settles after the hit, plus a short thud of filtered noise. */
function timpani(audio: BaseAudioContext, out: AudioNode, note: string, start: number, peak = 0.35): void {
  const oscillator = audio.createOscillator();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(frequencyOf(note) * 1.08, start);
  oscillator.frequency.exponentialRampToValueAtTime(frequencyOf(note), start + 0.08);

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.2);

  oscillator.connect(gain).connect(out);
  oscillator.start(start);
  oscillator.stop(start + 1.3);

  const thud = audio.createBufferSource();
  thud.buffer = noiseBuffer(audio, 0.15);
  const filter = audio.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 400;
  const thudGain = audio.createGain();
  thudGain.gain.setValueAtTime(peak * 0.5, start);
  thudGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);
  thud.connect(filter).connect(thudGain).connect(out);
  thud.start(start);
}

/** A timpani roll that grows from `from` to `to`. */
function timpaniRoll(audio: BaseAudioContext, out: AudioNode, note: string, start: number, duration: number, from = 0.04, to = 0.3): void {
  const strokes = Math.floor(duration / 0.06);
  for (let stroke = 0; stroke < strokes; stroke += 1) {
    timpani(audio, out, note, start + stroke * 0.06, from + (to - from) * (stroke / strokes));
  }
}

function cymbal(audio: BaseAudioContext, out: AudioNode, start: number, peak = 0.12, decay = 2.2): void {
  const source = audio.createBufferSource();
  source.buffer = noiseBuffer(audio, decay + 0.1);

  const filter = audio.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = 5500;

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + decay);

  source.connect(filter).connect(gain).connect(out);
  source.start(start);
}

/**
 * One verse of the tune. Gentle: glockenspiel melody over strings and bass.
 * Full: brass melody an octave lower, glockenspiel an octave higher and timpani on every bar.
 * Returns the time the verse ends.
 */
export function scheduleVerse(audio: BaseAudioContext, out: AudioNode, start: number, full: boolean): number {
  let time = start;
  MELODY.forEach(([note, eighths]) => {
    const duration = eighths * EIGHTH;
    if (full) {
      brass(audio, out, shiftOctave(note, -1), time, duration * 0.92);
      glockenspiel(audio, out, shiftOctave(note, 1), time, 0.05);
    } else {
      glockenspiel(audio, out, note, time, 0.08);
    }
    time += duration;
  });

  const stringPeak = full ? 0.055 : 0.04;
  BARS.forEach((bar, index) => {
    const barStart = start + PICKUP + index * BAR;
    const isLastBar = index === BARS.length - 1;
    if ('halves' in bar) {
      bar.halves.forEach((half, halfIndex) => {
        const halfStart = barStart + halfIndex * (BAR / 2);
        strings(audio, out, half.chord, halfStart, BAR / 2, stringPeak);
        bass(audio, out, half.bass, halfStart, BAR / 2);
      });
      return;
    }
    strings(audio, out, bar.chord, barStart, isLastBar ? BAR * 0.9 : BAR, stringPeak);
    bass(audio, out, bar.bass, barStart, BAR * 0.9);
    if (full) {
      timpani(audio, out, bar.bass.replace(/\d$/, '2'), barStart, 0.22);
    }
  });
  return time;
}

/**
 * The whole celebration piece from `start`:
 * 1. Opening: timpani roll and swelling strings (about 3 s).
 * 2. Jackpot: cymbal crash and a glockenspiel cascade up (about 4 s).
 * 3. Main theme: one gentle verse, one verse with the whole orchestra.
 * 4. Fanfare: three short brass calls and a long one.
 * 5. Ending: a big C major chord, the bells ring out.
 * Returns the time the main part can come back in: as the final chord fades.
 */
export function scheduleCelebration(audio: BaseAudioContext, out: AudioNode, start: number): number {
  timpaniRoll(audio, out, 'G2', start, 2.6);
  strings(audio, out, ['G3', 'B3', 'D4', 'G4'], start + 0.2, 2.8, 0.06);
  bass(audio, out, 'G2', start + 0.2, 2.8, 0.1);

  const jackpot = start + 3;
  cymbal(audio, out, jackpot, 0.14);
  timpani(audio, out, 'C3', jackpot, 0.4);
  const cascade = ['C5', 'E5', 'G5', 'C6', 'E6', 'G6', 'C7', 'E6', 'G6', 'C7', 'E7', 'G7'];
  cascade.forEach((note, index) => glockenspiel(audio, out, note, jackpot + index * 0.11, 0.08));
  strings(audio, out, ['C4', 'E4', 'G4', 'C5'], jackpot, 3.6, 0.06);
  bass(audio, out, 'C3', jackpot, 3.6, 0.12);
  glockenspiel(audio, out, 'G6', jackpot + 2.6, 0.06);
  glockenspiel(audio, out, 'B6', jackpot + 3.0, 0.06);

  const fanfare = scheduleMainPart(audio, out, jackpot + 4.2);

  cymbal(audio, out, fanfare, 0.1, 1.2);
  const calls: readonly { note: string; offset: number; long: boolean }[] = [
    { note: 'G4', offset: 0, long: false },
    { note: 'G4', offset: 0.22, long: false },
    { note: 'G4', offset: 0.44, long: false },
    { note: 'C5', offset: 0.66, long: true },
  ];
  calls.forEach((call) => {
    const duration = call.long ? 1.6 : 0.16;
    brass(audio, out, call.note, fanfare + call.offset, duration, 0.1);
    brass(audio, out, shiftOctave(call.note, 1), fanfare + call.offset, duration, 0.06);
  });
  ['G6', 'C7', 'E7', 'G7'].forEach((note, index) => glockenspiel(audio, out, note, fanfare + 0.66 + index * 0.09, 0.07));
  timpaniRoll(audio, out, 'C3', fanfare + 1.2, 1.6, 0.05, 0.3);

  const ending = fanfare + 2.9;
  cymbal(audio, out, ending, 0.16, 3.5);
  timpani(audio, out, 'C3', ending, 0.45);
  strings(audio, out, ['C3', 'G3', 'C4', 'E4', 'G4', 'C5'], ending, 3.2, 0.08);
  brass(audio, out, 'C4', ending, 3.0, 0.07);
  brass(audio, out, 'E4', ending, 3.0, 0.05);
  brass(audio, out, 'G4', ending, 3.0, 0.05);
  bass(audio, out, 'C2', ending, 3.2, 0.14);
  ['C6', 'E6', 'G6', 'C7'].forEach((note, index) => glockenspiel(audio, out, note, ending + index * 0.07, 0.08));
  glockenspiel(audio, out, 'C7', ending + 1.2, 0.05);
  return ending + 3.2;
}

/** The main part, as it loops after the celebration: the gentle verse, then the full orchestra. Returns its end. */
export function scheduleMainPart(audio: BaseAudioContext, out: AudioNode, start: number): number {
  const fullVerse = scheduleVerse(audio, out, start, false);
  return scheduleVerse(audio, out, fullVerse, true);
}

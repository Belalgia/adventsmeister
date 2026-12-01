import { bell, getContext, noiseBurst, tone } from '../../services/sound/audioEngine.ts';
import { isSoundEnabled } from '../../services/sound/soundSettings.ts';

/**
 * The noises of the sound story, synthesized like every other sound of the app.
 * Each one lasts about a second and has its own clear character (pitch, rhythm, noise or tone).
 */

export type StorySound = 'churchBell' | 'sleighBells' | 'footsteps' | 'fire' | 'door' | 'clock' | 'owl' | 'wind';

export const STORY_SOUNDS: Record<StorySound, { label: string; icon: string; play: (audio: AudioContext) => void }> = {
  churchBell: {
    label: 'Kirchenglocke',
    icon: '🔔',
    play: (audio) => {
      bell(audio, 196, 0, 0.22);
      bell(audio, 196, 0.6, 0.18);
    },
  },
  sleighBells: {
    label: 'Glöckchen am Schlitten',
    icon: '🛷',
    play: (audio) => {
      [0, 0.12, 0.2, 0.33, 0.45, 0.52, 0.66, 0.78, 0.86, 1].forEach((start, index) =>
        bell(audio, index % 2 === 0 ? 2350 : 2637, start, 0.05),
      );
    },
  },
  footsteps: {
    label: 'Schritte im Schnee',
    icon: '👣',
    play: (audio) => {
      [0, 0.32, 0.64, 0.96].forEach((start) => noiseBurst(audio, start, 0.16, 0.55, 900));
    },
  },
  fire: {
    label: 'Kaminfeuer',
    icon: '🔥',
    play: (audio) => {
      noiseBurst(audio, 0, 1.2, 0.18, 300);
      [0.05, 0.17, 0.21, 0.4, 0.46, 0.63, 0.7, 0.88, 0.95, 1.05].forEach((start) =>
        noiseBurst(audio, start, 0.015, 0.7, 5000),
      );
    },
  },
  door: {
    label: 'Knarrende Tür',
    icon: '🚪',
    play: (audio) => {
      tone(audio, { frequency: 160, endFrequency: 90, start: 0, duration: 0.9, type: 'sawtooth', gain: 0.07 });
      tone(audio, { frequency: 240, endFrequency: 150, start: 0.1, duration: 0.7, type: 'sawtooth', gain: 0.04 });
    },
  },
  clock: {
    label: 'Tickende Uhr',
    icon: '🕰️',
    play: (audio) => {
      [0, 0.25, 0.5, 0.75, 1].forEach((start, index) =>
        tone(audio, { frequency: index % 2 === 0 ? 1400 : 1000, start, duration: 0.04, type: 'square', gain: 0.06 }),
      );
    },
  },
  owl: {
    label: 'Eule',
    icon: '🦉',
    play: (audio) => {
      tone(audio, { frequency: 420, endFrequency: 380, start: 0, duration: 0.35, gain: 0.2 });
      tone(audio, { frequency: 400, endFrequency: 350, start: 0.5, duration: 0.6, gain: 0.2 });
    },
  },
  wind: {
    label: 'Wind',
    icon: '🌬️',
    play: (audio) => {
      noiseBurst(audio, 0, 1.4, 0.35, 450);
      tone(audio, { frequency: 520, endFrequency: 700, start: 0.1, duration: 1.1, gain: 0.02 });
    },
  },
};

export const STORY_SOUND_NAMES = Object.keys(STORY_SOUNDS) as StorySound[];

/** Plays one noise. Respects the mute switch, like every sound of the app. */
export function playStorySound(sound: StorySound): void {
  if (!isSoundEnabled()) {
    return;
  }
  try {
    const audio = getContext();
    if (audio) {
      STORY_SOUNDS[sound].play(audio);
    }
  } catch {
    // Sound is decoration everywhere else; here it simply stays silent.
  }
}

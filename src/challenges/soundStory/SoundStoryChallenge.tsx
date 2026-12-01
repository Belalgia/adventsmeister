import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { useSoundEnabled } from '../../services/sound/soundSettings.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './soundStory.css';
import { SOUND_STORY_LEVEL as LEVEL } from './soundStoryLevel.ts';
import { checkTaps, planStories } from './soundStoryLogic.ts';
import { playStorySound, STORY_SOUND_NAMES, STORY_SOUNDS, type StorySound } from './soundStorySounds.ts';

type Phase = 'ready' | 'listening' | 'input' | 'done';

/** Listen to a little story of noises, then tap the noises in the order you heard them. */
export function SoundStoryChallenge({ onSolved, onFailed }: ChallengeProps) {
  const stories = useMemo(() => planStories(STORY_SOUND_NAMES, LEVEL, createRandom(seedFromClock())), []);
  const soundEnabled = useSoundEnabled();
  const [phase, setPhase] = useState<Phase>('ready');
  const [round, setRound] = useState(0);
  const [taps, setTaps] = useState<StorySound[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  const listen = useCallback(
    (roundToPlay: number) => {
      clearTimers();
      setPhase('listening');
      setTaps([]);
      const story = stories[roundToPlay] ?? [];
      // Only the ears help here: no card lights up while the story plays.
      story.forEach((sound, index) => {
        timers.current.push(window.setTimeout(() => playStorySound(sound), 600 + index * LEVEL.gapMs));
      });
      timers.current.push(
        window.setTimeout(() => setPhase('input'), 600 + story.length * LEVEL.gapMs),
      );
    },
    [clearTimers, stories],
  );

  function tap(sound: StorySound) {
    if (phase !== 'input') {
      return;
    }
    const story = stories[round] ?? [];
    const nextTaps = [...taps, sound];
    const result = checkTaps(story, nextTaps);
    if (result === 'mistake') {
      const nextMistakes = mistakes + 1;
      setMistakes(nextMistakes);
      if (nextMistakes > LEVEL.maxMistakes) {
        setPhase('done');
        onFailed();
        return;
      }
      playSound('wrongKey');
      setTaps([]);
      timers.current.push(window.setTimeout(() => listen(round), 900));
      return;
    }
    playSound('tap');
    setTaps(nextTaps);
    if (result === 'roundComplete') {
      if (round + 1 >= stories.length) {
        setPhase('done');
        onSolved();
        return;
      }
      setRound(round + 1);
      timers.current.push(window.setTimeout(() => listen(round + 1), 1_000));
    }
  }

  const story = stories[round] ?? [];
  const statusText =
    phase === 'ready'
      ? 'Bereit? Die Geschichte spielt nur einmal.'
      : phase === 'listening'
        ? 'Gut zuhören …'
        : phase === 'input'
          ? `Jetzt du: ${taps.length} / ${story.length}`
          : '';

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Geschichte {round + 1} / {stories.length} · Fehler {mistakes} / {LEVEL.maxMistakes}
        </span>
      </div>
      <p className="sound-story__status">{statusText}</p>
      {soundEnabled ? null : <p className="sound-story__muted">Schalte oben rechts den Ton ein, sonst hörst du nichts.</p>}
      <div className="sound-story__cards challenge-board">
        {STORY_SOUND_NAMES.map((sound) => (
          <button
            key={sound}
            type="button"
            className="sound-card"
            onClick={() => tap(sound)}
            disabled={phase !== 'input'}
          >
            <span className="sound-card__icon" aria-hidden="true">
              {STORY_SOUNDS[sound].icon}
            </span>
            <span className="sound-card__label">{STORY_SOUNDS[sound].label}</span>
          </button>
        ))}
      </div>
      {phase === 'ready' ? (
        <div className="challenge-actions">
          <Button onClick={() => listen(0)} disabled={!soundEnabled}>
            Geschichte anhören
          </Button>
        </div>
      ) : null}
    </div>
  );
}

/** Shown in "Bevor es losgeht": every noise can be heard as often as you like before the attempt starts. */
export function SoundStoryPreview() {
  const [playing, setPlaying] = useState<StorySound | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function preview(sound: StorySound) {
    setPlaying(sound);
    playStorySound(sound);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPlaying(null), 1_200);
  }

  return (
    <div className="sound-story__preview">
      <p>Tippe die Karten an und hör dir die Geräusche in Ruhe an:</p>
      <div className="sound-story__cards">
        {STORY_SOUND_NAMES.map((sound) => (
          <button
            key={sound}
            type="button"
            className={`sound-card ${playing === sound ? 'sound-card--playing' : ''}`}
            onClick={() => preview(sound)}
          >
            <span className="sound-card__icon" aria-hidden="true">
              {STORY_SOUNDS[sound].icon}
            </span>
            <span className="sound-card__label">{STORY_SOUNDS[sound].label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

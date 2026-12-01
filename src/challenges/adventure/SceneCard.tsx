import { useState } from 'react';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { Typewriter } from '../../ui/Typewriter.tsx';
import { personalize } from './adventureLogic.ts';
import type { Scene, StoryChoice } from './adventureStory.ts';

interface SceneCardProps {
  scene: Scene;
  name: string;
  /** The golden letter of the current act, for `{letter}` in the text. */
  letter?: string;
  continueLabel: string;
  onContinue: () => void;
}

/** One moment of the story. With choices, the player answers first and then reads the reply. */
export function SceneCard({ scene, name, letter = '', continueLabel, onContinue }: SceneCardProps) {
  const [choice, setChoice] = useState<StoryChoice | null>(null);
  const waitingForChoice = scene.choices !== undefined && choice === null;

  return (
    <article className="adventure-scene">
      {scene.speaker ? <span className="adventure-scene__speaker">{scene.speaker}</span> : null}
      <p className="adventure-scene__text serif">
        <Typewriter text={personalize(scene.text, name, letter)} />
      </p>
      {choice ? (
        <>
          <p className="adventure-scene__answer">„{choice.label}“</p>
          <p className="adventure-scene__text serif">
            <Typewriter text={personalize(choice.reply, name, letter)} />
          </p>
        </>
      ) : null}
      <div className="adventure-scene__actions">
        {waitingForChoice
          ? scene.choices?.map((option) => (
              <Button
                key={option.label}
                variant="secondary"
                fullWidth
                onClick={() => {
                  playSound('tap');
                  setChoice(option);
                }}
              >
                {option.label}
              </Button>
            ))
          : (
            <Button fullWidth onClick={onContinue}>
              {continueLabel}
            </Button>
          )}
      </div>
    </article>
  );
}

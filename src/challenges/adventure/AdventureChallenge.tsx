import { useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { useMusic } from '../../services/sound/musicService.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './adventure.css';
import { AdventureGame } from './AdventureGame.tsx';
import { AdventureMap } from './AdventureMap.tsx';
import { codePartOfStation, personalize } from './adventureLogic.ts';
import { EPILOGUE, STATIONS } from './adventureStory.ts';
import { SceneCard } from './SceneCard.tsx';

type View =
  | { kind: 'map'; justFinished: number | null }
  | { kind: 'station'; station: number; step: number }
  | { kind: 'epilogue'; scene: number };

/**
 * Door 24: "Heiligabend: Die Nacht des Schlittens".
 *
 * A map leads through four stations. Every station tells a piece of the story and contains
 * two or three games (harder versions of the calendar's challenges). A finished station is
 * saved as checkpoint and reveals one digit of the real padlock code. Failing a game ends the
 * attempt; after the cooldown the player continues at the station where she failed.
 */
export function AdventureChallenge({ onSolved, onFailed, checkpoint, onCheckpoint, context }: ChallengeProps) {
  const [finishedStations, setFinishedStations] = useState(() => Math.min(Math.max(checkpoint, 0), STATIONS.length));
  const [view, setView] = useState<View>({ kind: 'map', justFinished: null });
  const name = context.recipientName;

  const currentStep = view.kind === 'station' ? STATIONS[view.station]?.steps[view.step] : undefined;
  const isListeningGame = currentStep?.type === 'game' && currentStep.game === 'simon';
  useMusic(isListeningGame ? null : 'adventure');

  function finishStation(stationIndex: number) {
    const finished = stationIndex + 1;
    playSound('fragmentSparkle');
    setFinishedStations(finished);
    onCheckpoint(finished);
    setView({ kind: 'map', justFinished: stationIndex });
  }

  function nextStep(stationIndex: number, stepIndex: number) {
    const station = STATIONS[stationIndex];
    if (!station) {
      return;
    }
    if (stepIndex + 1 < station.steps.length) {
      setView({ kind: 'station', station: stationIndex, step: stepIndex + 1 });
    } else {
      finishStation(stationIndex);
    }
  }

  if (view.kind === 'epilogue') {
    const scene = EPILOGUE[view.scene];
    if (!scene) {
      return null;
    }
    const last = view.scene === EPILOGUE.length - 1;
    return (
      <div className="challenge adventure">
        <SceneCard
          key={`epilogue-${view.scene}`}
          scene={scene}
          name={name}
          continueLabel={last ? 'Den Code ansehen' : 'Weiter'}
          onContinue={() => {
            if (last) {
              playSound('challengeWon');
              onSolved();
            } else {
              setView({ kind: 'epilogue', scene: view.scene + 1 });
            }
          }}
        />
      </div>
    );
  }

  if (view.kind === 'station') {
    const station = STATIONS[view.station];
    const step = station?.steps[view.step];
    if (!station || !step) {
      return null;
    }
    const gameSteps = station.steps.filter((candidate) => candidate.type === 'game');
    const gameNumber = station.steps.slice(0, view.step + 1).filter((candidate) => candidate.type === 'game').length;
    const isLastStep = view.step === station.steps.length - 1;
    return (
      <div className="challenge adventure">
        <div className="adventure__station-head">
          <span>
            Station {view.station + 1} · {station.name}
          </span>
          {step.type === 'game' ? (
            <span>
              Teil {gameNumber} von {gameSteps.length}
            </span>
          ) : null}
        </div>
        {step.type === 'scene' ? (
          <>
            {isLastStep ? (
              <div className="adventure__digit-preview serif" aria-label="Neue Ziffer">
                {codePartOfStation(context.padlockCode, view.station, STATIONS.length)}
              </div>
            ) : null}
            <SceneCard
              key={`${station.id}-${view.step}`}
              scene={step.scene}
              name={name}
              continueLabel={isLastStep ? 'Anhänger nehmen' : 'Weiter'}
              onContinue={() => nextStep(view.station, view.step)}
            />
          </>
        ) : (
          <section className="adventure__game" key={`${station.id}-${view.step}`}>
            <h2 className="adventure__game-title serif">{step.title}</h2>
            <p className="adventure__game-howto">{personalize(step.howTo, name)}</p>
            <AdventureGame kind={step.game} onSolved={() => nextStep(view.station, view.step)} onFailed={onFailed} />
          </section>
        )}
      </div>
    );
  }

  const allDone = finishedStations >= STATIONS.length;
  const nextStation = STATIONS[finishedStations];

  return (
    <div className="challenge adventure">
      <AdventureMap
        code={context.padlockCode}
        finishedStations={finishedStations}
        justFinished={view.justFinished}
      />
      <div className="challenge-actions">
        {allDone ? (
          <Button fullWidth onClick={() => setView({ kind: 'epilogue', scene: 0 })}>
            Zum Abflug des Schlittens
          </Button>
        ) : (
          <Button fullWidth onClick={() => setView({ kind: 'station', station: finishedStations, step: 0 })}>
            {finishedStations === 0 ? 'Das Abenteuer beginnt' : `Weiter zum ${nextStation?.name ?? ''}`}
          </Button>
        )}
      </div>
    </div>
  );
}

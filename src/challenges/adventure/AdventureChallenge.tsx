import { useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { useMusic } from '../../services/sound/musicService.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './adventure.css';
import { AdventureGame } from './AdventureGame.tsx';
import { AdventureMap } from './AdventureMap.tsx';
import { lettersOfCode, positionOfCheckpoint } from './adventureLogic.ts';
import { ACTS, EPILOGUE, type Act } from './adventureStory.ts';
import { SceneCard } from './SceneCard.tsx';

type View =
  | { kind: 'map'; justFinished: number | null }
  | { kind: 'act'; act: number; step: number }
  | { kind: 'epilogue'; scene: number };

const GAMES_PER_ACT = ACTS.map((act) => act.steps.filter((step) => step.type === 'game').length);

/** Step index of the `gameInAct`-th game of an act; it resumes at Fips' explanation right before it. */
function resumeStep(act: Act, gameInAct: number): number {
  if (gameInAct === 0) {
    return 0;
  }
  const gameSteps = act.steps.flatMap((step, index) => (step.type === 'game' ? [index] : []));
  const gameStep = gameSteps[gameInAct] ?? 0;
  return act.steps[gameStep - 1]?.type === 'scene' ? gameStep - 1 : gameStep;
}

/**
 * Door 24: "Heiligabend: Die Rettung der Weihnacht".
 *
 * A map leads through four acts with 2, 3, 3 and 4 games. Fips explains every game in the dialogue.
 * Every solved game is saved as checkpoint, so a failed attempt continues right there after the
 * cooldown. Each act ends with a golden letter; the letters come from the padlock code (1 = A, 2 = B …),
 * and nothing in the story says that they are a code.
 */
export function AdventureChallenge({ onSolved, onFailed, checkpoint, onCheckpoint, context }: ChallengeProps) {
  const totalGames = GAMES_PER_ACT.reduce((sum, games) => sum + games, 0);
  const [solvedGames, setSolvedGames] = useState(() => Math.min(Math.max(checkpoint, 0), totalGames));
  const [view, setView] = useState<View>({ kind: 'map', justFinished: null });
  const name = context.recipientName;
  const letters = lettersOfCode(context.padlockCode);
  const position = positionOfCheckpoint(GAMES_PER_ACT, solvedGames);
  // An act counts as finished on the map once its last game is solved.
  const finishedActs = position.act;

  useMusic(view.kind === 'epilogue' ? 'finale' : 'adventure');

  function solveGame() {
    const solved = solvedGames + 1;
    setSolvedGames(solved);
    onCheckpoint(solved);
  }

  function nextStep(actIndex: number, stepIndex: number) {
    const act = ACTS[actIndex];
    if (!act) {
      return;
    }
    if (stepIndex + 1 < act.steps.length) {
      setView({ kind: 'act', act: actIndex, step: stepIndex + 1 });
    } else {
      playSound('fragmentSparkle');
      setView({ kind: 'map', justFinished: actIndex });
    }
  }

  function startNextAct() {
    if (solvedGames === 0) {
      playSound('fanfare');
    }
    const act = ACTS[position.act];
    if (act) {
      setView({ kind: 'act', act: position.act, step: resumeStep(act, position.gameInAct) });
    }
  }

  if (view.kind === 'epilogue') {
    const scene = EPILOGUE[view.scene];
    if (!scene) {
      return null;
    }
    const last = view.scene === EPILOGUE.length - 1;
    return (
      <div className="challenge adventure adventure--finale">
        <SceneCard
          key={`epilogue-${view.scene}`}
          scene={scene}
          name={name}
          continueLabel={last ? 'Frohe Weihnachten!' : 'Weiter'}
          onContinue={() => {
            if (last) {
              onSolved();
            } else {
              setView({ kind: 'epilogue', scene: view.scene + 1 });
            }
          }}
        />
      </div>
    );
  }

  if (view.kind === 'act') {
    const act = ACTS[view.act];
    const step = act?.steps[view.step];
    if (!act || !step) {
      return null;
    }
    const letter = letters[view.act] ?? '';
    const gameNumber = act.steps.slice(0, view.step + 1).filter((candidate) => candidate.type === 'game').length;
    const isLastStep = view.step === act.steps.length - 1;
    const showsLetter = step.type === 'scene' && step.scene.text.includes('{letter}');
    return (
      <div className="challenge adventure">
        <div className="adventure__station-head">
          <span>
            Akt {view.act + 1} · {act.name}
          </span>
          {step.type === 'game' ? (
            <span>
              Aufgabe {gameNumber} von {GAMES_PER_ACT[view.act]}
            </span>
          ) : null}
        </div>
        {step.type === 'scene' ? (
          <>
            {showsLetter ? (
              <div className="adventure__digit-preview serif" aria-label="Goldener Buchstabe">
                {letter}
              </div>
            ) : null}
            <SceneCard
              key={`${act.id}-${view.step}`}
              scene={step.scene}
              name={name}
              letter={letter}
              continueLabel={isLastStep ? 'Zur Karte' : 'Weiter'}
              onContinue={() => nextStep(view.act, view.step)}
            />
          </>
        ) : (
          <section className="adventure__game" key={`${act.id}-${view.step}`}>
            <h2 className="adventure__game-title serif">{step.title}</h2>
            <AdventureGame
              kind={step.game}
              onSolved={() => {
                solveGame();
                nextStep(view.act, view.step);
              }}
              onFailed={onFailed}
            />
          </section>
        )}
      </div>
    );
  }

  const allDone = finishedActs >= ACTS.length;
  const nextAct = ACTS[position.act];

  return (
    <div className="challenge adventure">
      <AdventureMap code={context.padlockCode} finishedActs={finishedActs} justFinished={view.justFinished} />
      <div className="challenge-actions">
        {allDone ? (
          <Button fullWidth onClick={() => setView({ kind: 'epilogue', scene: 0 })}>
            Zum Weihnachtsmann
          </Button>
        ) : (
          <Button fullWidth onClick={startNextAct}>
            {solvedGames === 0 ? 'Das Abenteuer beginnt' : `Weiter: ${nextAct?.name ?? ''}`}
          </Button>
        )}
      </div>
    </div>
  );
}

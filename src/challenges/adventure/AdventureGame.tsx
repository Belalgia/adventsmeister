import { BridgeGame } from '../bridge/BridgeGame.tsx';
import { CaesarWheelGame } from '../caesarWheel/CaesarWheelGame.tsx';
import { CaveHatsGame } from '../caveHats/CaveHatsGame.tsx';
import { CircuitGame } from '../circuit/CircuitGame.tsx';
import { HanoiGame } from '../hanoi/HanoiGame.tsx';
import { JugsGame } from '../jugs/JugsGame.tsx';
import { LightsOutGame } from '../lightsOut/LightsOutGame.tsx';
import { NimGame } from '../nim/NimGame.tsx';
import { SimonGame } from '../simon/SimonGame.tsx';
import {
  ADVENTURE_BRIDGE,
  ADVENTURE_CAESAR,
  ADVENTURE_CAVE,
  ADVENTURE_CIRCUIT,
  ADVENTURE_HANOI,
  ADVENTURE_JUGS,
  ADVENTURE_LIGHTS,
  ADVENTURE_NIM,
  ADVENTURE_SIMON,
} from './adventureLevels.ts';
import type { GameKind } from './adventureStory.ts';

interface AdventureGameProps {
  kind: GameKind;
  onSolved: () => void;
  onFailed: () => void;
}

/** Maps a game of the story to the reusable game component and its adventure level. */
export function AdventureGame({ kind, onSolved, onFailed }: AdventureGameProps) {
  const results = { onSolved, onFailed };
  switch (kind) {
    case 'caesar':
      return (
        <CaesarWheelGame
          ciphertext={ADVENTURE_CAESAR.ciphertext}
          plaintext={ADVENTURE_CAESAR.plaintext}
          maxTurns={ADVENTURE_CAESAR.maxTurns}
          {...results}
        />
      );
    case 'jugs':
      return (
        <JugsGame
          capacities={ADVENTURE_JUGS.capacities}
          target={ADVENTURE_JUGS.target}
          maxSteps={ADVENTURE_JUGS.maxSteps}
          {...results}
        />
      );
    case 'cave':
      return <CaveHatsGame elves={ADVENTURE_CAVE.elves} minPerColor={ADVENTURE_CAVE.minPerColor} {...results} />;
    case 'bridge':
      return (
        <BridgeGame
          times={ADVENTURE_BRIDGE.times}
          limit={ADVENTURE_BRIDGE.limit}
          timeLimitMs={ADVENTURE_BRIDGE.timeLimitMs}
          {...results}
        />
      );
    case 'circuit':
      return <CircuitGame level={ADVENTURE_CIRCUIT} {...results} />;
    case 'lightsOut':
      return (
        <LightsOutGame
          size={ADVENTURE_LIGHTS.size}
          startPresses={ADVENTURE_LIGHTS.startPresses}
          maxMoves={ADVENTURE_LIGHTS.maxMoves}
          {...results}
        />
      );
    case 'simon':
      return <SimonGame config={ADVENTURE_SIMON} {...results} />;
    case 'hanoi':
      return <HanoiGame discs={ADVENTURE_HANOI.discs} maxMoves={ADVENTURE_HANOI.maxMoves} {...results} />;
    case 'nim':
      return <NimGame start={ADVENTURE_NIM.start} maxTake={ADVENTURE_NIM.maxTake} {...results} />;
  }
}

import { BridgeGame } from '../bridge/BridgeGame.tsx';
import { CaesarWheelGame } from '../caesarWheel/CaesarWheelGame.tsx';
import { CaveHatsGame } from '../caveHats/CaveHatsGame.tsx';
import { CircuitGame } from '../circuit/CircuitGame.tsx';
import { JugsGame } from '../jugs/JugsGame.tsx';
import { NimGame } from '../nim/NimGame.tsx';
import { SnowballGame } from '../snowball/SnowballChallenge.tsx';
import {
  ADVENTURE_ASSEMBLY,
  ADVENTURE_BRIDGE,
  ADVENTURE_CAVE,
  ADVENTURE_CIRCUIT,
  ADVENTURE_CIRCUIT_TIME_MS,
  ADVENTURE_ESCAPE,
  ADVENTURE_JUGS,
  ADVENTURE_NIM,
  ADVENTURE_PACKING,
  ADVENTURE_RADIO,
  ADVENTURE_ROUTE,
  ADVENTURE_SIGNPOST,
  ADVENTURE_STORM,
} from './adventureLevels.ts';
import type { GameKind } from './adventureStory.ts';
import { AssemblyLineGame } from './games/AssemblyLineGame.tsx';
import { EscapeRoomGame } from './games/EscapeRoomGame.tsx';
import { PackingGame } from './games/PackingGame.tsx';
import { RadioGame } from './games/RadioGame.tsx';
import { RouteGame } from './games/RouteGame.tsx';

interface AdventureGameProps {
  kind: GameKind;
  onSolved: () => void;
  onFailed: () => void;
}

/** Maps a game of the story to its component and its adventure level. */
export function AdventureGame({ kind, onSolved, onFailed }: AdventureGameProps) {
  const results = { onSolved, onFailed };
  switch (kind) {
    case 'escapeRoom':
      return <EscapeRoomGame level={ADVENTURE_ESCAPE} {...results} />;
    case 'cave':
      return <CaveHatsGame elves={ADVENTURE_CAVE.elves} minPerColor={ADVENTURE_CAVE.minPerColor} {...results} />;
    case 'signpost':
      return (
        <CaesarWheelGame
          ciphertext={ADVENTURE_SIGNPOST.ciphertext}
          plaintext={ADVENTURE_SIGNPOST.plaintext}
          maxTurns={ADVENTURE_SIGNPOST.maxTurns}
          {...results}
        />
      );
    case 'bridge':
      return (
        <BridgeGame times={ADVENTURE_BRIDGE.times} limit={ADVENTURE_BRIDGE.limit} timeLimitMs={ADVENTURE_BRIDGE.timeLimitMs} {...results} />
      );
    case 'nim':
      return <NimGame start={ADVENTURE_NIM.start} maxTake={ADVENTURE_NIM.maxTake} {...results} />;
    case 'circuit':
      return <CircuitGame level={ADVENTURE_CIRCUIT} timeLimitMs={ADVENTURE_CIRCUIT_TIME_MS} {...results} />;
    case 'assemblyLine':
      return <AssemblyLineGame level={ADVENTURE_ASSEMBLY} {...results} />;
    case 'jugs':
      return <JugsGame capacities={ADVENTURE_JUGS.capacities} target={ADVENTURE_JUGS.target} maxSteps={ADVENTURE_JUGS.maxSteps} {...results} />;
    case 'packing':
      return <PackingGame level={ADVENTURE_PACKING} {...results} />;
    case 'route':
      return <RouteGame level={ADVENTURE_ROUTE} {...results} />;
    case 'radio':
      return (
        <RadioGame
          ciphertext={ADVENTURE_RADIO.ciphertext}
          keyword={ADVENTURE_RADIO.keyword}
          maxTries={ADVENTURE_RADIO.maxTries}
          {...results}
        />
      );
    case 'storm':
      return <SnowballGame course={ADVENTURE_STORM} skin="storm" {...results} />;
  }
}

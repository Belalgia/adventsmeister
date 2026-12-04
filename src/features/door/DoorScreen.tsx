import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { UnlockedVault } from '../../core/crypto/secretVault.ts';
import { getChallenge } from '../../challenges/registry.ts';
import { doorColor } from '../../content/calendarLayout.ts';
import type { DoorDefinition } from '../../domain/types.ts';
import { codeWord } from '../../challenges/adventure/adventureLogic.ts';
import { calendarTrack, useMusic } from '../../services/sound/musicService.ts';
import { playSound } from '../../services/sound/soundService.ts';
import type { ProgressApi } from '../../state/useProgress.ts';
import { Padlock } from '../../ui/Padlock.tsx';
import { FINAL_DOOR } from '../finale/finaleCast.ts';
import { ChallengeScreen } from '../challenge/ChallengeScreen.tsx';
import { RewardValue } from '../challenge/RewardValue.tsx';
import { EntryKeyPanel } from './entryKeys/EntryKeyPanel.tsx';
import './DoorScreen.css';

const UNLOCK_MS = 750;
const SWING_MS = 650;

interface DoorScreenProps {
  door: DoorDefinition;
  session: UnlockedVault;
  progress: ProgressApi;
  /** Position of the tapped calendar tile, for the zoom-in transition. */
  origin: DOMRect | null;
  onBack: () => void;
}

type OpeningPhase = 'closed' | 'unlocking' | 'swinging';

function zoomStyle(origin: DOMRect | null): CSSProperties | undefined {
  if (!origin || typeof window === 'undefined') {
    return undefined;
  }
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const scale = Math.max(origin.width / Math.min(viewportWidth, 480), 0.1);
  const dx = origin.left + origin.width / 2 - viewportWidth / 2;
  const dy = origin.top + origin.height / 2 - viewportHeight / 2;
  return {
    '--zoom-from': `translate(${dx}px, ${dy}px) scale(${scale})`,
  } as CSSProperties;
}

export function DoorScreen({ door, session, progress, origin, onBack }: DoorScreenProps) {
  const doorProgress = progress.door(door.number);
  // Decided once per visit: a door solved during this visit keeps showing the challenge
  // (and its reward dialog) until the player goes back to the calendar.
  const [solvedOnArrival] = useState(doorProgress.challengeSolved);
  const [opening, setOpening] = useState<OpeningPhase>('closed');
  const [wiggle, setWiggle] = useState(0);
  const timers = useRef<number[]>([]);
  const challenge = getChallenge(door.challengeId);
  const color = doorColor(door.number);
  const reward =
    door.reward.kind === 'padlockCode'
      ? { isPadlockCode: true, value: codeWord(session.payload.padlockCode) }
      : { isPadlockCode: false, value: door.reward.text };

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);
  // The challenge screen chooses its own music; everything else on the door keeps the calendar tune.
  // In front of the door it is still the same place as the calendar: the same music, only softer
  // (after the last door that is the celebration).
  const calendarFinished = progress.door(FINAL_DOOR).challengeSolved;
  useMusic(doorProgress.keySolved && !solvedOnArrival ? undefined : calendarTrack(calendarFinished, true));

  function handleCorrect() {
    playSound('unlock');
    setOpening('unlocking');
    timers.current.push(
      window.setTimeout(() => {
        playSound('doorCreak');
        setOpening('swinging');
      }, UNLOCK_MS),
      window.setTimeout(() => progress.solveKey(door.number), UNLOCK_MS + SWING_MS),
    );
  }

  function handleWrong() {
    playSound('wrongKey');
    setWiggle((count) => count + 1);
  }

  if (solvedOnArrival) {
    return (
      <main className="screen door-screen" style={zoomStyle(origin)}>
        <button type="button" className="back-link" onClick={onBack}>
          ‹ Kalender
        </button>
        <section className="door-solved">
          <span className="door-solved__number serif">{door.number}</span>
          <span className="door-solved__status">Gelöst · {challenge.title}</span>
          <span className="door-solved__label">
            {reward.isPadlockCode ? 'Deine goldenen Buchstaben' : 'Deine Fragmente'}
          </span>
          <RewardValue value={reward.value} />
        </section>
      </main>
    );
  }

  if (doorProgress.keySolved) {
    return (
      <ChallengeScreen
        doorNumber={door.number}
        challenge={challenge}
        role={session.role}
        progress={progress}
        reward={reward}
        context={{ recipientName: session.payload.recipientName, padlockCode: session.payload.padlockCode }}
        onBack={onBack}
      />
    );
  }

  const lockColor = color === 'cream' ? 'var(--color-rust)' : 'var(--color-gold)';

  return (
    <main className="screen door-screen" style={zoomStyle(origin)}>
      <button type="button" className="back-link" onClick={onBack}>
        ‹ Kalender
      </button>
      <div className="door-frame">
        <div className="door-frame__inside" aria-hidden="true">
          <span className="serif">Challenge</span>
        </div>
        <section className={`door-panel door-panel--${color} ${opening === 'swinging' ? 'door-panel--swinging' : ''}`}>
          <span className="door-panel__number serif">{door.number}</span>
          <Padlock
            size={door.entryKey.kind === 'nonogram' ? 52 : 72}
            color={lockColor}
            wiggleKey={wiggle}
            open={opening !== 'closed'}
            keyholeLight={opening === 'unlocking'}
          />
          <EntryKeyPanel
            entryKey={door.entryKey}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
            locked={opening !== 'closed'}
            finaleNotes={progress.state.finaleNotes}
            onFinaleNotesChange={progress.saveFinaleNotes}
          />
        </section>
      </div>
    </main>
  );
}

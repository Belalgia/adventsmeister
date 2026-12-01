import { useCallback, useRef, useState } from 'react';
import { CALENDAR_CONFIG } from '../../config/calendarConfig.ts';
import { remainingCooldownMs } from '../../core/calendar/doorRules.ts';
import type { AccessRole } from '../../core/crypto/secretVault.ts';
import type { ChallengeContext, ChallengeDefinition } from '../../domain/types.ts';
import { challengeTrack, useMusic, type MusicTrack } from '../../services/sound/musicService.ts';
import { playSound } from '../../services/sound/soundService.ts';
import type { ProgressApi } from '../../state/useProgress.ts';
import { useNow } from '../../state/useNow.ts';
import { Button } from '../../ui/Button.tsx';
import { Dialog } from '../../ui/Dialog.tsx';
import { RewardDialog } from './RewardDialog.tsx';
import './ChallengeScreen.css';

interface ChallengeScreenProps {
  doorNumber: number;
  challenge: ChallengeDefinition;
  role: AccessRole;
  progress: ProgressApi;
  reward: { isPadlockCode: boolean; value: string };
  context: ChallengeContext;
  onBack: () => void;
}

type Phase = 'rules' | 'playing' | 'won' | 'failed';

/** undefined: the challenge picks its music itself (the adventure switches between its pieces). */
function musicTrack(challenge: ChallengeDefinition, doorNumber: number): MusicTrack | null | undefined {
  if (challenge.music === 'none') {
    return null;
  }
  if (challenge.music === 'adventure') {
    return undefined;
  }
  return challengeTrack(doorNumber, challenge.timed === true);
}

function formatDuration(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Hosts one challenge: shows the rule dialog when the challenge has a constraint,
 * guarantees that a result is reported only once per attempt, and handles the retry cooldown.
 */
export function ChallengeScreen({ doorNumber, challenge, role, progress, reward, context, onBack }: ChallengeScreenProps) {
  const now = useNow(1000);
  const [phase, setPhase] = useState<Phase>(challenge.rule ? 'rules' : 'playing');
  const [attempt, setAttempt] = useState(0);
  const reported = useRef(false);

  const cooldownMs = remainingCooldownMs(progress.door(doorNumber), { now, role }, CALENDAR_CONFIG.retryCooldownMs);
  const coolingDown = cooldownMs > 0 && phase !== 'won';
  const playing = !coolingDown && phase === 'playing';
  // Listening games stay silent already in the rules dialog, where their sounds can be tried out.
  // After a win the success song plays until the way back to the calendar.
  // The adventure's closing music is left to play out.
  const wonTrack = challenge.music === 'adventure' ? undefined : 'success';
  const track = phase === 'won' ? wonTrack : playing || challenge.music === 'none' ? musicTrack(challenge, doorNumber) : 'door';
  useMusic(track);

  const handleCheckpoint = useCallback(
    (checkpoint: number) => progress.saveCheckpoint(doorNumber, checkpoint),
    [progress, doorNumber],
  );

  const handleSolved = useCallback(() => {
    if (reported.current) return;
    reported.current = true;
    progress.solveChallenge(doorNumber);
    setPhase('won');
  }, [progress, doorNumber]);

  const handleFailed = useCallback(() => {
    if (reported.current) return;
    reported.current = true;
    playSound('fail');
    progress.failChallenge(doorNumber);
    setPhase('failed');
  }, [progress, doorNumber]);

  function startNewAttempt() {
    reported.current = false;
    setAttempt((count) => count + 1);
    setPhase(challenge.rule ? 'rules' : 'playing');
  }

  const { Component } = challenge;

  return (
    <main className="screen challenge-screen">
      <button type="button" className="back-link" onClick={onBack}>
        ‹ Kalender
      </button>
      <header className="challenge-screen__header">
        <span className="challenge-screen__door">Tür {doorNumber} · Challenge</span>
        <h1 className="challenge-screen__title serif">{challenge.title}</h1>
        <p className="challenge-screen__howto">{challenge.howTo}</p>
        {challenge.rule ? <p className="challenge-screen__rule">Vorgabe: {challenge.rule}</p> : null}
      </header>

      {coolingDown && phase !== 'failed' ? (
        <section className="challenge-screen__cooldown" aria-live="polite">
          <p>Der letzte Versuch hat nicht geklappt.</p>
          <p className="challenge-screen__timer serif">{formatDuration(cooldownMs)}</p>
          <p>Danach kannst du es erneut versuchen.</p>
        </section>
      ) : null}

      {playing ? (
        <section className="challenge-screen__game">
          <Component
            key={attempt}
            onSolved={handleSolved}
            onFailed={handleFailed}
            checkpoint={progress.door(doorNumber).checkpoint}
            onCheckpoint={handleCheckpoint}
            context={context}
          />
        </section>
      ) : null}

      {!coolingDown && phase === 'rules' && challenge.rule ? (
        <Dialog
          title="Bevor es losgeht"
          actions={
            <>
              <Button onClick={() => setPhase('playing')}>Verstanden, los geht’s</Button>
              <Button variant="secondary" onClick={onBack}>
                Später
              </Button>
            </>
          }
        >
          <p>{challenge.howTo}</p>
          <p>
            <strong>Vorgabe:</strong> {challenge.rule}
          </p>
          {challenge.Preview ? <challenge.Preview /> : null}
          <p>Du hast einen Versuch. Klappt es nicht, kannst du es nach einer kurzen Wartezeit erneut probieren.</p>
        </Dialog>
      ) : null}

      {phase === 'failed' ? (
        <Dialog
          title="Leider nicht"
          actions={
            role === 'admin' ? (
              <>
                <Button onClick={startNewAttempt}>Sofort nochmal (Admin)</Button>
                <Button variant="secondary" onClick={onBack}>
                  Zum Kalender
                </Button>
              </>
            ) : (
              <Button onClick={onBack}>Zum Kalender</Button>
            )
          }
        >
          <p>Die Vorgabe wurde diesmal nicht geschafft.</p>
          <p>
            In {Math.round(CALENDAR_CONFIG.retryCooldownMs / 60000)} Minuten kannst du es erneut versuchen. Die Tür bleibt
            offen.
          </p>
        </Dialog>
      ) : null}

      {phase === 'won' ? (
        <RewardDialog isPadlockCode={reward.isPadlockCode} value={reward.value} onClose={onBack} />
      ) : null}
    </main>
  );
}

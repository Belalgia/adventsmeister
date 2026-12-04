import { useEffect, useRef } from 'react';
import { CALENDAR_CONFIG } from '../../config/calendarConfig.ts';
import { doorVisualState } from '../../core/calendar/doorRules.ts';
import type { AccessRole } from '../../core/crypto/secretVault.ts';
import { DOOR_ORDER } from '../../content/calendarLayout.ts';
import { possessive } from '../../core/text/possessive.ts';
import { calendarTrack, useMusic } from '../../services/sound/musicService.ts';
import type { ProgressApi } from '../../state/useProgress.ts';
import { StarIcon } from '../../ui/icons.tsx';
import { FinaleCast } from '../finale/FinaleCast.tsx';
import { forgetCelebrationHeard, unmuteForFirstCelebration } from '../finale/celebrationSound.ts';
import { FINAL_DOOR } from '../finale/finaleCast.ts';
import { NightScene } from '../scenery/NightScene.tsx';
import { DoorTile } from './DoorTile.tsx';
import './CalendarScreen.css';

interface CalendarScreenProps {
  recipientName: string;
  /** Where the real gift waits; Santa tells after door 24. */
  giftLocation: string | undefined;
  role: AccessRole;
  now: Date;
  progress: ProgressApi;
  onOpenDoor: (number: number, rect: DOMRect) => void;
}

export function CalendarScreen({ recipientName, giftLocation, role, now, progress, onOpenDoor }: CalendarScreenProps) {
  const context = { now, year: CALENDAR_CONFIG.year, role };
  // Once the last door is solved, everybody from the adventure celebrates on the calendar.
  const finished = progress.door(FINAL_DOOR).challengeSolved;
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (finished) {
      unmuteForFirstCelebration(role);
    }
  }, [finished, role]);
  useMusic(calendarTrack(finished, false));

  return (
    <NightScene fitScreen>
      <main className="calendar">
        <header className="calendar__header">
          <StarIcon size={28} color="var(--color-gold)" filled={false} />
          <h1 className="calendar__title serif">{possessive(recipientName)} Adventskalender</h1>
          <p className="calendar__year serif">{CALENDAR_CONFIG.year}</p>
        </header>
        <div ref={gridRef} className="calendar__grid">
          {DOOR_ORDER.map((number) => (
            <DoorTile
              key={number}
              number={number}
              state={doorVisualState(number, progress.door(number), context)}
              onOpen={onOpenDoor}
            />
          ))}
        </div>
        {role === 'admin' ? (
          <div className="calendar__admin">
            <span className="calendar__admin-badge">Admin-Modus: alle Türen offen</span>
            <button
              type="button"
              className="calendar__admin-reset"
              onClick={() => {
                if (window.confirm('Admin-Testfortschritt zurücksetzen? Der Stand der Beschenkten bleibt unberührt.')) {
                  progress.reset();
                  forgetCelebrationHeard(role);
                }
              }}
            >
              Test-Fortschritt zurücksetzen
            </button>
          </div>
        ) : null}
        {finished ? <FinaleCast recipientName={recipientName} giftLocation={giftLocation} gridRef={gridRef} /> : null}
      </main>
    </NightScene>
  );
}

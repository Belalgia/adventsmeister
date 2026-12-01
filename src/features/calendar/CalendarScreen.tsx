import { CALENDAR_CONFIG } from '../../config/calendarConfig.ts';
import { doorVisualState } from '../../core/calendar/doorRules.ts';
import type { AccessRole } from '../../core/crypto/secretVault.ts';
import { DOOR_ORDER } from '../../content/calendarLayout.ts';
import { possessive } from '../../core/text/possessive.ts';
import { useMusic } from '../../services/sound/musicService.ts';
import type { ProgressApi } from '../../state/useProgress.ts';
import { StarIcon } from '../../ui/icons.tsx';
import { NightScene } from '../scenery/NightScene.tsx';
import { DoorTile } from './DoorTile.tsx';
import './CalendarScreen.css';

interface CalendarScreenProps {
  recipientName: string;
  role: AccessRole;
  now: Date;
  progress: ProgressApi;
  onOpenDoor: (number: number, rect: DOMRect) => void;
}

export function CalendarScreen({ recipientName, role, now, progress, onOpenDoor }: CalendarScreenProps) {
  const context = { now, year: CALENDAR_CONFIG.year, role };
  useMusic('calendar');

  return (
    <NightScene fitScreen>
      <main className="calendar">
        <header className="calendar__header">
          <StarIcon size={28} color="var(--color-gold)" filled={false} />
          <h1 className="calendar__title serif">{possessive(recipientName)} Adventskalender</h1>
          <p className="calendar__year serif">{CALENDAR_CONFIG.year}</p>
        </header>
        <div className="calendar__grid">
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
                }
              }}
            >
              Test-Fortschritt zurücksetzen
            </button>
          </div>
        ) : null}
      </main>
    </NightScene>
  );
}

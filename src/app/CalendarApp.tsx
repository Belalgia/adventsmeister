import { useEffect, useState } from 'react';
import { CALENDAR_CONFIG } from '../config/calendarConfig.ts';
import { isDoorReachable } from '../core/calendar/doorRules.ts';
import type { UnlockedVault } from '../core/crypto/secretVault.ts';
import { getDoor } from '../content/doors.ts';
import { CalendarScreen } from '../features/calendar/CalendarScreen.tsx';
import { DoorScreen } from '../features/door/DoorScreen.tsx';
import { useNow } from '../state/useNow.ts';
import { useProgress } from '../state/useProgress.ts';
import { MuteButton } from '../ui/MuteButton.tsx';

type View = { name: 'calendar' } | { name: 'door'; number: number; origin: DOMRect | null };

export function CalendarApp({ session }: { session: UnlockedVault }) {
  const progress = useProgress(session.role);
  const now = useNow();
  const [view, setView] = useState<View>({ name: 'calendar' });

  // Scroll to the top whenever the view changes (door screens are long on small phones).
  useEffect(() => {
    window.scrollTo?.(0, 0);
  }, [view]);

  if (view.name === 'door') {
    const reachable = isDoorReachable(view.number, { now, year: CALENDAR_CONFIG.year, role: session.role });
    if (reachable) {
      return (
        <>
          <MuteButton />
          <DoorScreen
            key={view.number}
            door={getDoor(view.number)}
            session={session}
            progress={progress}
            origin={view.origin}
            onBack={() => setView({ name: 'calendar' })}
          />
        </>
      );
    }
  }

  return (
    <>
      <MuteButton />
      <CalendarScreen
        recipientName={session.payload.recipientName}
        giftLocation={session.payload.giftLocation}
        role={session.role}
        now={now}
        progress={progress}
        onOpenDoor={(number, origin) => setView({ name: 'door', number, origin })}
      />
    </>
  );
}

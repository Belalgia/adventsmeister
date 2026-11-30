import { useState } from 'react';
import type { UnlockedVault } from '../core/crypto/secretVault.ts';
import { AccessScreen } from '../features/access/AccessScreen.tsx';
import { CalendarApp } from './CalendarApp.tsx';
import { loadSession, saveSession } from '../state/session.ts';

/** Root: access gate first, then the calendar for the unlocked role. */
export function App() {
  const [session, setSession] = useState<UnlockedVault | null>(() => loadSession());

  if (!session) {
    return (
      <div className="app-shell">
        <AccessScreen
          onUnlocked={(unlocked) => {
            saveSession(unlocked);
            setSession(unlocked);
          }}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      {/* Keyed by role: user and admin progress are separate stores. */}
      <CalendarApp key={session.role} session={session} />
    </div>
  );
}

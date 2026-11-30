# Architektur

## Schichten

```
src/
├── app/            Einstieg: Zugang → Kalender, Navigation, Kopierschutz
├── config/         Kalender-Einstellungen, generierter Tresor (vault.generated.ts)
├── core/           Reine Logik ohne React: Krypto, Regeln, Speicher, Nonogramm, Hilfsfunktionen
├── domain/         Typen des Fachmodells (Tür, Eingangsschlüssel, Challenge, Belohnung)
├── content/        Inhalte: 24 Türen, Kalender-Anordnung, Finale-Nonogramm
├── challenges/     24 Minispiele, je Ordner: <name>Logic.ts (rein) + <Name>Challenge.tsx (Ansicht)
├── features/       Bildschirme: access, calendar, door (inkl. Eingangsschlüssel), challenge, scenery
├── services/       Seiteneffekte nach außen: Sound (Web Audio)
├── state/          React-Hooks: Fortschritt, Sitzung, Uhrzeit
├── styles/         Design-Tokens und globale Regeln
└── ui/             Wiederverwendbare Bausteine: Button, Dialog, Padlock, LampRow, NonogramBoard …
```

Abhängigkeiten zeigen nur nach innen: `features` → `challenges`/`content`/`state` → `core`/`domain`.
`core` kennt weder React noch den Browser-Speicher direkt (Speicher wird als Interface übergeben).

## Austauschbarkeit

Eine Tür ist reine Konfiguration (`DoorDefinition` in `src/domain/types.ts`):

| Teil | Wo | Austausch |
|---|---|---|
| Eingangsschlüssel | `doors.ts`, Feld `entryKey` | Art `text`, `choice`, `lamps` oder `nonogram` und Inhalt ändern |
| Challenge | `doors.ts`, Feld `challengeId` | beliebige Id aus `challenges/registry.ts` |
| Belohnung | `doors.ts`, Feld `reward` | Fragment-Label (`Z1`–`Z12`, `S1`–`S11`) oder `padlockCode` |

Jede Challenge erfüllt dieselbe Schnittstelle (`ChallengeProps`: `onSolved`, `onFailed`). Hat sie eine
Vorgabe (`rule`), zeigt der `ChallengeScreen` vorher den Infotext, der bestätigt werden muss. Nur
Challenges mit Vorgabe können scheitern. Der Host stellt sicher, dass ein Ergebnis pro Versuch genau
einmal gemeldet wird.

## Ablauf

1. **Zugang** (`AccessScreen`): Der eingegebene Code wird gegen den Tresor geprüft und ergibt die Rolle
   (`user` oder `admin`) und die entschlüsselten Daten (Name, Schlosscode). Die Sitzung liegt in
   `sessionStorage`, nach einem Neustart der App wird der Code erneut abgefragt.
2. **Kalender** (`CalendarScreen`): Türzustand aus `doorVisualState` (gelöst, heute, offen, verschlossen).
3. **Tür** (`DoorScreen`): Eingangsschlüssel. Falsch: nur das Schloss wackelt. Richtig: Schloss springt
   auf, Licht aus dem Schlüsselloch, die Tür schwingt auf.
4. **Challenge** (`ChallengeScreen`): Infotext (falls Vorgabe), Spiel, danach Belohnungsdialog oder
   Fehlversuch mit Wartezeit (`CALENDAR_CONFIG.retryCooldownMs`, Admin ohne Wartezeit).

## Speicherstand und Updates

Der Fortschritt liegt ausschließlich im `localStorage` des Geräts (`adventsmeister:progress:user`,
getrennt davon `adventsmeister:progress:admin`). Damit ein neues Deployment, etwa ein Bugfix an einer
Tür, nie einen Spielstand zerstört, gelten diese Regeln:

- **Stabile Schlüssel:** Türen werden über `door-01` … `door-24` adressiert, nie über Array-Positionen.
  Inhalte einer Tür dürfen sich ändern, der Stand bleibt zugeordnet.
- **Versioniertes Schema:** `ProgressState.schemaVersion`. Jede Formänderung braucht eine Migration in
  `progressMigrations.ts`. Ältere Stände werden Schritt für Schritt hochgezogen.
- **Robustes Laden:** Unbekannte Felder werden verworfen, kaputte Felder durch Standardwerte ersetzt,
  fehlende Türen ergänzt. Ein einzelner defekter Wert kostet nie den restlichen Fortschritt.
- **Service Worker:** Der Service Worker (`registerType: 'autoUpdate'`) tauscht nur App-Dateien aus und
  rührt den `localStorage` nicht an.

Diese Regeln sind durch `src/core/storage/progress.test.ts` abgesichert.

## Sicherheit

- Zugangscodes werden mit **PBKDF2-SHA-256** (150.000 Iterationen, eigener Salt) gehasht und nur als
  Hash verglichen, in konstanter Zeit.
- Name und Schlosscode sind mit **AES-GCM** verschlüsselt. Der Schlüssel wird per PBKDF2 aus dem
  jeweiligen Code abgeleitet, mit einem anderen Salt als der Prüfhash. Im Repository steht kein
  personenbezogener Klartext.
- Erzeugt wird der Tresor mit `npm run vault` (`scripts/generate-vault.ts`). Die Klartexte gibt es nur im
  Terminal.
- **Grenzen:** Ein vierstelliger Code hat nur 10.000 Möglichkeiten. Wer den Quelltext analysiert, kann
  ihn trotz PBKDF2 mit Rechenaufwand durchprobieren. Für den Zweck (eine technisch unerfahrene Person
  soll nichts vorab sehen) ist das ausreichend. Die Rätsellösungen selbst stehen bewusst lesbar in
  `doors.ts`, damit Inhalte wartbar bleiben.
- Markieren und Kopieren ist in der App gesperrt (CSS plus `copyProtection.ts`), außer bei Fragmenten
  (`.selectable`) und Eingabefeldern. Screenshots lassen sich in einer PWA technisch nicht verhindern.

## Tests

- **Logik:** jede Challenge-Logik, Regeln, Speicher, Migration, Krypto.
- **Lösbarkeit:** Tests beweisen, dass jedes Rätsel genau eine Lösung hat bzw. lösbar ist:
  Finale-Nonogramm, Mini-Nonogramm, Queens, Takuzu, Schaltkreis, Schloss-Rätsel, Sokoban, Brücke,
  Krüge, Höher/Tiefer.
- **Inhalt:** 24 Türen, jede Challenge existiert, alle 23 Fragmente genau einmal vergeben, jede
  Antwort wird akzeptiert.
- **Komponenten:** Zugang, Türen, Challenge-Host (Vorgabe, Einmal-Meldung, Wartezeit), Kopierschutz,
  Regressionstest für den Belohnungsdialog.

`npm run check` führt Typprüfung, Lint und Tests aus. Der Deploy-Workflow veröffentlicht nur, wenn alles
grün ist.

## Sounds

Alle Effekte werden zur Laufzeit mit der Web Audio API synthetisiert (`services/sound/soundService.ts`).
Es gibt keine Audiodateien und damit keine Lizenzfragen. Der Audio-Kontext startet erst nach der ersten
Berührung (Vorgabe von iOS).

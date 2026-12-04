# Architektur

## Schichten

```
src/
├── app/            Einstieg: Zugang → Kalender, Navigation, Kopierschutz
├── config/         Kalender-Einstellungen, generierter Tresor (vault.generated.ts)
├── core/           Reine Logik ohne React: Krypto, Regeln, Speicher, Nonogramm, Hilfsfunktionen
├── domain/         Typen des Fachmodells (Tür, Eingangsschlüssel, Challenge, Belohnung)
├── content/        Inhalte: 24 Türen, Kalender-Anordnung, Finale-Nonogramm
├── challenges/     24 Minispiele, je Ordner: <name>Logic.ts (rein), <name>Level.ts (Daten),
│                   <Name>Game.tsx (parametrisierte Ansicht) und <Name>Challenge.tsx (Hülle mit Level);
│                   adventure/ ist das Abenteuer hinter Tür 24
├── features/       Bildschirme: access, calendar, door (inkl. Eingangsschlüssel), challenge, scenery
├── services/       Seiteneffekte nach außen: Sound und Musik (Web Audio), Stummschalter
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

Jede Challenge erfüllt dieselbe Schnittstelle (`ChallengeProps`: `onSolved`, `onFailed`, dazu
`checkpoint`/`onCheckpoint` für lange Spiele und `context` mit Name und Schlosscode aus dem Tresor).
Jede Challenge hat eine Vorgabe (`rule`): Der `ChallengeScreen` zeigt vorher den Infotext, der bestätigt
werden muss, und nach einem Fehlschlag gilt die Wartezeit. Der Host stellt sicher, dass ein Ergebnis pro
Versuch genau einmal gemeldet wird.

Spiele, die das Abenteuer an Tür 24 in schwererer Form wiederverwendet, sind als parametrisierte
`…Game.tsx` gebaut (z. B. `HanoiGame` mit `discs` und `maxMoves`). Die Kalender-Challenge ist nur eine
dünne Hülle, die ihr Level übergibt. Zeitlimits laufen über `challenges/shared/useCountdown.ts`, das
gegen eine feste Deadline rechnet und deshalb auch bei gedrosselten Timern im Hintergrund stimmt.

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
  `progressMigrations.ts`. Ältere Stände werden Schritt für Schritt hochgezogen. Version 2 ergänzt pro
  Tür einen `checkpoint` (Stationen des Abenteuers) und entfernt die früheren Freitext-Notizen an Tür 24,
  deren Hinweise jetzt automatisch erscheinen. Gemalte Felder und alle gelösten Türen bleiben erhalten.
- **Robustes Laden:** Unbekannte Felder werden verworfen, kaputte Felder durch Standardwerte ersetzt,
  fehlende Türen ergänzt. Ein einzelner defekter Wert kostet nie den restlichen Fortschritt.
- **Service Worker:** Der Service Worker (`registerType: 'autoUpdate'`) tauscht nur App-Dateien aus und
  rührt den `localStorage` nicht an.

Diese Regeln sind durch `src/core/storage/progress.test.ts` abgesichert.

## Sicherheit

- Zugangscodes werden mit **PBKDF2-SHA-256** (150.000 Iterationen, eigener Salt) gehasht und nur als
  Hash verglichen, in konstanter Zeit.
- Name, Schlosscode und Ort des Geschenks sind mit **AES-GCM** verschlüsselt. Der Schlüssel wird per PBKDF2 aus dem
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
- **Lösbarkeit und faire Vorgaben:** Tests beweisen, dass jedes Rätsel genau eine Lösung hat bzw.
  lösbar ist und dass jede Zug-, Schritt- oder Zeitvorgabe erreichbar ist: Finale-Nonogramm,
  Mini-Nonogramm, Queens, Takuzu, beide Schaltkreise, Sokoban, Schiebepuzzle, beide Brücken, alle Krüge,
  Lichterketten, Geheimrad, Nim, Höher/Tiefer und alle Stationen des Abenteuers.
- **Inhalt:** 24 Türen, jede Challenge existiert und hat eine Vorgabe, alle 23 Fragmente genau einmal
  vergeben, jede Antwort wird akzeptiert, die Geschichte spricht die Spielerin mit Namen an.
- **Komponenten:** Zugang, Türen, Challenge-Host (Vorgabe, Einmal-Meldung, Wartezeit), Kopierschutz,
  Regressionstest für den Belohnungsdialog.

`npm run check` führt Typprüfung, Lint und Tests aus. Der Deploy-Workflow veröffentlicht nur, wenn alles
grün ist.

## Sounds und Musik

Alle Effekte und die Musik werden zur Laufzeit mit der Web Audio API synthetisiert
(`services/sound/`). Es gibt keine Audiodateien und damit keine Lizenzfragen. Die Musik spielt
gemeinfreie Melodien: im Kalender ein lebhaftes „Jingle Bells“ mit Schlittenglöckchen, vor einer Tür
dasselbe Stück leiser (es läuft weiter, nur die Lautstärke sinkt), in den Challenges je nach Tür „Good King
Wenceslas“, „O Tannenbaum“ oder „We Wish You a Merry Christmas“ (benachbarte Türen nie gleich, bei Spielen
auf Zeit schneller), „Deck the Halls“ nach einer geschafften Challenge, „We Wish You a Merry Christmas“ im
Abenteuer und einmalig „Joy to the World“ zum Schluss. Im Dialog „Bevor es losgeht“ und während der
Wartezeit ist es still. Die Musik läuft nur, solange die App sichtbar ist (`visibilitychange`). Geschichte und
Rätseltexte erscheinen wie mit der Schreibmaschine (`ui/Typewriter.tsx`, ein Tipp zeigt alles). Beim Glockenspiel bleibt es still, weil man die Töne
hören muss. Der Lautsprecher-Knopf oben rechts schaltet alles stumm; die Einstellung liegt pro Gerät
unter `adventsmeister:settings:sound`, getrennt vom Fortschritt. Der Audio-Kontext startet erst nach der
ersten Berührung (Vorgabe von iOS).

## App-Icon

Das Icon zeigt ein goldenes, einen Spalt geöffnetes Türchen mit „24“ und „M“. Die Quellen liegen in
`docs/icons/`, die PNGs in `public/icons/` werden daraus erzeugt:

```bash
rsvg-convert -w 512 -h 512 docs/icons/icon.svg -o public/icons/icon-512.png
rsvg-convert -w 192 -h 192 docs/icons/icon.svg -o public/icons/icon-192.png
rsvg-convert -w 180 -h 180 docs/icons/icon.svg -o public/icons/apple-touch-icon.png
rsvg-convert -w 512 -h 512 docs/icons/icon-maskable.svg -o public/icons/icon-512-maskable.png
```

Achtung: iOS übernimmt das Icon nur beim Hinzufügen zum Home-Bildschirm. Ein geändertes Icon kommt erst
an, wenn die App gelöscht und neu hinzugefügt wird.

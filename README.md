# Adventsmeister

Ein Rätsel-Adventskalender als Progressive Web App. 24 Türen, jede mit einem kleinen Eingangsschlüssel
(Kopfnuss auf der Tür) und einer Challenge (Minispiel dahinter). Jede gelöste Challenge gibt ein Fragment
eines Nonogramms frei. Die 23 Fragmente ergeben das Bild, das Tür 24 öffnet. Hinter Tür 24 wartet ein
langes Abenteuer in vier Stationen, das Ziffer für Ziffer den Code für ein echtes Zahlenschloss freigibt.

- React 19, TypeScript (strict), Vite, vite-plugin-pwa
- Vitest und Testing Library
- Mobile First, offlinefähig, auf den Startbildschirm installierbar
- Synthetisierte Sounds und gemeinfreie Weihnachtsmusik, mit Stummschalter
- Keine Laufzeit-Abhängigkeiten außer React

## Schnellstart

```bash
npm install
npm run dev        # Entwicklungsserver
npm run check      # Typprüfung, Lint und alle Tests
npm run build      # Produktions-Build nach dist/
npm run preview    # Build lokal ansehen
```

Node 22.18 oder neuer wird vorausgesetzt (für `node script.ts`).

## Zugangscodes, Name und Schlosscode

Codes, der Name der Beschenkten, der Zahlenschloss-Code und der Ort des Geschenks stehen nie im Klartext im Repository.
Sie liegen verschlüsselt in `src/config/vault.generated.ts` (Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#sicherheit)).

Neu erzeugen, zum Beispiel wenn sich der Schlosscode ändert (genau 4 Ziffern von 1 bis 9). `--gift` ergänzt
den Satz des Weihnachtsmanns nach Tür 24: „Dein Geschenk liegt <Ort>.“

```bash
npm run vault -- --user <Nutzercode> --admin <Admincode> --name <Name> --padlock <Schlosscode> --gift "<Ort>"
```

Danach committen und deployen. Der Fortschritt der Spielerin bleibt dabei erhalten.

## Admin-Modus

Mit dem Admincode sind alle Türen sofort offen, ohne Wartezeit nach Fehlversuchen. An Tür 24 sind im
Admin-Modus alle Nonogramm-Hinweise sichtbar, damit sie sich testen lässt. Der Admin-Fortschritt
wird getrennt gespeichert und lässt sich über das Symbol oben links im Kalender zurücksetzen. Der Stand der Beschenkten auf demselben
Gerät wird dabei nicht berührt.

## Deployment auf GitHub Pages

1. Ein neues Repository auf GitHub anlegen, zum Beispiel `adventsmeister`.
2. Zuerst auf GitHub unter **Settings → Pages → Build and deployment → Source** den Eintrag
   **GitHub Actions** wählen. Ohne diesen Schritt schlägt der erste Deploy mit 404 fehl.
3. Code hochladen:
   ```bash
   git remote add origin git@github.com:<benutzer>/adventsmeister.git
   git push -u origin main
   ```
4. Der Workflow `.github/workflows/deploy.yml` prüft, testet, baut und veröffentlicht bei jedem Push auf `main`.
   Die URL lautet danach `https://<benutzer>.github.io/adventsmeister/`.

Schlägt ein Test fehl, wird nichts veröffentlicht. Die live laufende Version bleibt dann unverändert.

## Inhalte ändern

Alle Türen stehen in [`src/content/doors.ts`](src/content/doors.ts). Eine Challenge austauschen heißt:
eine `challengeId` ändern. Neue Challenges werden in [`src/challenges/registry.ts`](src/challenges/registry.ts)
registriert. Eine Anleitung steht in [docs/CONTENT.md](docs/CONTENT.md).

## Dokumentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): Aufbau, Datenfluss, Speicherstand und Updates, Sicherheit, Tests
- [docs/CONTENT.md](docs/CONTENT.md): alle 24 Türen im Überblick, Inhalte austauschen
- [CREDITS.md](CREDITS.md): Herkunft von Sounds und Grafiken

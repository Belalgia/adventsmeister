# Inhalte

## Die 24 Türen

Die Eingangsschlüssel haben bewusst keinen Titel: Worum es geht, soll man selbst herausfinden.
Die Spalte „Thema“ ist nur für dich.

| Tür | Thema | Eingangsschlüssel | Lösung | Challenge | Vorgabe | Fragment |
|---:|---|---|---|---|---|---|
| 1 | Fangfrage | Rentier: Schwanz als Bein zählen? | 4 / vier | Schneeflocken fangen | 25 Flocken in 45 Sekunden | Z10 |
| 2 | Formenreihe | ⭐ 🔔 ⭐ 🔔 🔔 ⭐ 🔔 🔔 🔔 … (Formen antippen) | ⭐🔔🔔🔔🔔 | Glockenspiel („Morgen kommt der Weihnachtsmann“) | 10 Runden, 3 Fehler | S3 |
| 3 | Nahaufnahme | Ausschnitt einer Zeichnung | Zuckerstange | Was wird das? (Zoom-out) | 6 Bilder in 60 Sekunden, 1 Fehler | Z17 |
| 4 | Schatten | Welcher Schneemann wirft den Schatten? | C | Das kleine Bild (Nonogramm 7 × 7, nur Einzelzahlen, Tippen malt oder leert) | 3 Minuten | S14 |
| 5 | binäre Suche | Buch mit 1.000 Seiten: wie oft höchstens umschlagen? | 10 | Kugel-Code knacken | 10 Versuche | Z5, S9 |
| 6 | Spiegeluhr | Uhr im Spiegel | 7:30 / halb acht | Lichtstrahl | höchstens 7 Drehungen (mindestens 5 nötig) | Z13, S18 |
| 7 | Was gehört nicht dazu | Stollen, Spekulatius, Brezel, Lebkuchen | Brezel | Klanggeschichte | 3 Geschichten, 2 Fehler | Z2 |
| 8 | Wimmelbild | Lebkuchenherzen auf dem Teller zählen | 9 | Sterne zählen (Runde 1 bis 8 Sterne, dann steigend 10 bis 15) | 6 Runden, 2 Fehler | S6 |
| 9 | optische Täuschung | Welche goldene Kerze ist größer? | Gleich groß | Gefrorenes Fenster (Frost wegwischen, Finger und Föhn) | 4 Bilder in 75 Sekunden, 1 Fehler | Z19 |
| 10 | Streichholz | 6+4=4, ein Streichholz umlegen | 0+4=4 oder 8-4=4 | Plätzchenblech (Match-3 mit Fall-Animation) | 14 ⭐ in 15 Zügen | S11 |
| 11 | Wer bin ich | vier Beine, fliegt, Geweih, rote Nase | Rentier | Weihnachtswort (LAMETTA) | 6 Versuche | Z8, S1 |
| 12 | Würfelnetz | Was liegt dem ⭐ gegenüber? | 🎁 | Schneeflocke ausschneiden | 3 Blätter, 1 Fehler | Z15, S16 |
| 13 | Fangfrage | 5 Kerzen, 2 ausgepustet | 2 | Kugeln ausschalten 4 × 4 (mindestens 7 Züge nötig) | 2 Minuten | Z4, S7 |
| 14 | Fibonacci | 21, 34, 55, 89, ? | 144 | Schneeball durch Tore | 9 Tore, 3 Versuche | Z11, S20 |
| 15 | Dreiecke zählen | Tannenbaum aus Dreiecken | 12 | Baum schmücken (Fehler nach Regeln finden) | 3 Bäume, 2 Fehlgriffe | Z1, S13 |
| 16 | Gauß | 1 + 2 + … + 1.000 | 500500 | Rentierpfad (Zip 6 × 6) | 3 Minuten | Z18, S4 |
| 17 | Caesar +1 | Das Wort geht hier eindeutig einen Schritt zu weit: AJNUTUFSO | ZIMTSTERN | Kakao für alle (Rohre drehen) | 18 Drehungen (14 nötig) | Z7, S10 |
| 18 | Binärzahl | 8 Lampen ohne Zahlen selbst anschalten: binäres Alter | Lampen 3 und 5 an (40) | Kodieren (Lauflängen-Code) | 7 Zeilen, 2 Fehler | Z14, S2 |
| 19 | Pfeilfolge | Start C3, → → ↑ ↑ ← ↓ ← ← | B2 | Eis-Rutsch-Labyrinth | 12 Züge (9 nötig) | Z9, S17 |
| 20 | römische Zahlen | XIV + IX − VII | 16 / XVI | Rentiersprung (Springertour 5 × 5) | 4 Minuten, Zurücknehmen frei | Z20, S8 |
| 21 | Waage | 🎁 = 🔔🔔🔔, 🔔🔔 = ⭐⭐⭐⭐ | 6 | Sterne und Schneeflocken (Takuzu) | 3 Minuten | Z6, S15 |
| 22 | Fangfrage | Schlitten und Glocke | 5 (Cent) | Weihnachtsmützen (Queens 9 × 9, helle Farben) | 3 Minuten | Z3, Z12, S5 |
| 23 | Gleichungssystem | 🎄 🔔 ⭐, Punkt vor Strich | 30 | Der Weihnachtskrimi (Wahrheitstafel) | 8 Minuten, 3-mal prüfen, 1 Anklage | Z16, S12, S19 |
| 24 | Nonogramm | das große Bild | Weihnachtsbaum | Heiligabend: Die Rettung der Weihnacht | je Aufgabe eigene | goldene Buchstaben |

Die Fragmente sind die 40 Zeilen- (`Z`) und Spaltenhinweise (`S`) des 20 × 20-Nonogramms
(Weihnachtsbaum mit Stern) aus `src/content/finale.ts`. Ihr Text wird automatisch aus dem Bild berechnet.
Leichte Türen geben 1 Hinweis, schwere 2, die Türen 22 und 23 je 3.

Die Zuordnung Tür → Hinweise ist **fest** und durch einen Test abgesichert: Die Spielerin schreibt die
Hinweise selbst auf, also muss jede Tür immer dieselben ausgeben, egal welches Rätsel sie enthält.
Tür 24 zeigt nur die Beschriftungen Z1–Z20 und S1–S20, keine Hinweise und keine Anleitung.

## Lösungen der Challenges (zum Testen)

| Challenge | Lösung |
|---|---|
| Haus vom Nikolaus | an einer unteren Ecke starten, z. B. unten links → unten rechts → oben rechts → oben links → unten links → oben rechts → Dach → oben links → unten rechts |
| Höher oder tiefer? | immer die Mitte des möglichen Bereichs tippen |
| Eis-Rutsch-Labyrinth (Tür 19) | hoch, rechts, hoch, links, runter, links, runter, links, runter |
| Rentiersprung (Tür 20) | A1 C2 E1 D3 E5 C4 A5 B3 C1 A2 B4 D5 E3 D1 B2 A4 C5 E4 D2 B1 A3 B5 C3 E2 D4 (Spalten A–E, Zeilen 1–5 von oben) |
| Rentierpfad (Tür 16) | Zeile/Spalte ab 1: 3/4 4/4 4/3 3/3 3/2 3/1 4/1 4/2 5/2 5/1 6/1 6/2 6/3 5/3 5/4 6/4 6/5 6/6 5/6 5/5 4/5 4/6 3/6 3/5 2/5 2/6 1/6 1/5 1/4 2/4 2/3 1/3 1/2 1/1 2/1 2/2 |
| Weihnachtskrimi (Tür 23) | Mia war es (nur bei ihr lügt genau einer: Hanne). Lügen je Verdacht: Bruno 2, Fritzi 2, Hanne 3, Kalle 3, Mia 1 |
| Kugeln ausschalten (Tür 13) | Kugeln 1, 2, 4, 5, 6, 9, 12 antippen (zeilenweise von 1 gezählt) |
| Lichtstrahl (Tür 6) | genau diese 5 Spiegel drehen (Zeile/Spalte, oben links = Z1/S1): Z1/S4, Z2/S1, Z3/S2, Z3/S4, Z6/S2 |
| Das kleine Bild (Tür 4) | kleiner Tannenbaum: Spitze in Spalte 4, breiteste Zeile 4, Stamm Zeilen 6 und 7 |
| Glockenspiel (Tür 2) | Melodie „Morgen kommt der Weihnachtsmann“; Glocken von links oben nach rechts unten = C D E F G A |
| Schiebepuzzle | geht in 12 Zügen |
| Geschenke schieben | geht in 17 Schritten |
| Das letzte Plätzchen | immer so nehmen, dass 13, 9, 5 oder 1 Plätzchen übrig bleiben (erster Zug: 2) |
| Geschenketurm | 15 Züge sind das Minimum: das kleinste Geschenk jeden zweiten Zug im Kreis links → Mitte → rechts |
| Die Wichtel aus der dunklen Höhle | jeder Neue stellt sich genau an die Grenze zwischen Schwarz und Weiß, sonst ans Ende |
| Kugeln sortieren | nur Paare tauschen, bei denen die größere Zahl links steht |
| Das Geheimrad | 7-mal nach rechts drehen → FROHE WEIHNACHTEN |
| Sterne und Schneeflocken | Zeilen: ★❄★❄★❄ / ❄★❄★❄★ / ★❄❄★★❄ / ❄★★❄❄★ / ★★❄★❄❄ / ❄❄★❄★★ |
| Der Schaltkreis | A an, B aus, C an, D an, E an, F aus |
| Bilderrätsel | ein Geschenk mit Schleife |
| Glühwein abmessen | 5 l füllen → in 3 l gießen → 3 l leeren → 5 l in 3 l → 5 l füllen → in 3 l gießen (4 l bleiben) |
| Weihnachtsmützen | Spalten je Zeile (1-basiert): 7, 1, 9, 2, 4, 6, 3, 8, 5 |
| Die Brücke bei Nacht | 1+2 hin, 1 zurück, 5+10 hin, 2 zurück, 1+2 hin = 17 min |

### Tür 24: Heiligabend, die Rettung der Weihnacht

Textabenteuer in vier Akten mit 2, 3, 3 und 4 Aufgaben. Graf Griesgram hat die Wichtel in seine Eisburg
entführt; Fips holt die Beschenkte zur Hilfe. Fips erklärt jedes Spiel im Dialog („Alles klar, los!“ oder
„Erklär’s mir genau“ mit Tipp), die Spiele selbst zeigen keinen Erklärtext.

Jede gelöste Aufgabe wird gespeichert (Checkpoint). Scheitert eine, geht es nach der Wartezeit genau bei
Fips’ Erklärung dieser Aufgabe weiter. Am Ende jedes Akts findet sie ohne Erklärung einen goldenen
Buchstaben. Die Buchstaben entstehen zur Laufzeit aus dem Schlosscode im Tresor (1 = A, 2 = B, …); nirgends
steht, dass sie ein Code sind. Erst der Weihnachtsmann sagt am Ende, dass sie den Schlüssel schon hat.
Der Schlosscode darf deshalb nur die Ziffern 1 bis 9 enthalten (`npm run vault` prüft das).

| Akt | Aufgabe | Lösung |
|---|---|---|
| 1 Die Befreiung (Eisburg) | Griesgrams Kerker (Escape Room, 2 Fehlversuche) | Teppich: Zettel „Zähle nur, was leuchtet“. Brennende Kerzen: Rot 3, Grün 1, Gold 4 → Truhe 3-1-4 → Schlüssel → Tür |
| | Mützen-Höhle (12 Wichtel) | jeden Neuen an die Grenze zwischen Schwarz und Weiß stellen |
| 2 Der Weg nach Hause (Eisfluss) | Griesgrams Geheimschrift (3-mal prüfen) | linkes Schild = EISBURG; rechtes Schild: EISFLUSS HINTER DER EICHE |
| | Brücke bei Nacht (1/3/6/8/12, 29 Brücken-Minuten, 4 Minuten) | 1+3 hin, 1 zurück, 8+12 hin, 3 zurück, 1+3 hin, 1 zurück, 1+6 hin = 29 |
| | Plätzchen-Duell gegen Knorz (23, 1 bis 4) | erst 2 nehmen, dann immer auf 5 ergänzen (21, 16, 11, 6, 1 übrig lassen) |
| 3 Die Werkstatt | Schaltkasten (3 Versuche, 4 Minuten) | A aus, B aus, C an, D an, E aus, F an |
| | Wichtel-Fließband (24 Spielzeuge, 3 Fehler) | Rot: 🧸 🪀, Grün: 🚂 🎨, Gold: ⚽ 🪁 |
| | Glühwein 4 l / 9 l → 6 l (10 Schritte) | 9 l füllen → in 4 l → 4 l leeren → in 4 l → 4 l leeren → 1 l in 4 l → 9 l füllen → in 4 l gießen |
| 4 Die letzte Reise (Himmel) | Geschenke verladen (5 × 4, 3 Minuten, Pakete kommen zufällig gedreht) | Laderaum zeilenweise: Rot Rot Rot Gold Gold / Grün Rot Blau Gold Gold / Grün Blau Blau Blau Lila / Grün Grün Klein Lila Lila |
| | Die schnellste Route (2 Versuche) | Nordpol → Polarlicht → Tannenwald → Zuhause = 13 Minuten |
| | Der Funkspruch (Vigenère, Schlüssel STERN, 3 Versuche) | LADET MICH EIN |
| | Durch den Sturm (11 Lücken, 3 Versuche) | immer zur Mitte der nächsten Lücke lenken |

Ende: drei Textblöcke des Weihnachtsmanns („Genau diese Gabe ist der Schlüssel zu deinem Geschenk … Es wartet schon bei dir zu Hause“), dazu einmalig „Joy to the World“. Danach zeigt der Dialog die
vier goldenen Buchstaben, keine Ziffern.

Die Figuren sprechen die Beschenkte mit Namen an. Der Name kommt zur Laufzeit aus dem verschlüsselten
Tresor; im Text steht nur der Platzhalter `{name}`. Die Geschichte liegt in
`src/challenges/adventure/adventureStory.ts`, die Spielparameter in `adventureLevels.ts`.

### Nach Tür 24: das Fest auf dem Kalender

Ist die Challenge von Tür 24 gelöst, stehen alle Türen offen: dieselben Türen in Originalfarbe und -größe,
nur auf ihrem Scharnier aufgeklappt, dahinter eine dunkle Öffnung. Alle Figuren des Abenteuers feiern
zusammen im Schnee vor dem Kalender: der Weihnachtsmann, Fips, Pip, Lotte, Opa Tannzapf,
Kobold Knorz und Graf Griesgram.

- Der Weihnachtsmann steht immer in der Mitte, die anderen links und rechts von ihm, jedes Mal neu
  ausgelost. Springt eine Figur, bleibt ihr Schatten auf dem Schnee.
- Plätze und Tätigkeiten (winken, hüpfen, schunkeln, Nickerchen, Plätzchen) werden bei jedem Anzeigen des
  Kalenders neu ausgelost. Fips und der Weihnachtsmann winken immer.
- Begrüßungsrunde: Wer winkt, sagt nacheinander in zufälliger Reihenfolge einmal einen Gruß, Fips und der
  Weihnachtsmann mit dem Namen der Beschenkten. Die Blase des Weihnachtsmanns bleibt am Ende stehen; hat
  nach ihm noch jemand gesprochen, sagt er einen Schlusssatz. Ein Antippen beendet die Runde.
- Jede Figur hat einen Pool an Grüßen und Sprüchen, pro Anzeigen werden ein Gruß und 3 Sprüche ausgelost.
  Antippen lässt die Figur reihum einen davon sagen.
- Der Weihnachtsmann fragt beim 9. Antippen „Hast du dein Geschenk schon gefunden?“ und sagt beim
  10. „Dein Geschenk liegt <Ort>.“ Das wiederholt sich alle 10 Mal (19/20, 29/30, …). Der Ort
  kommt verschlüsselt aus dem Tresor (`--gift`). Fehlt er, sagt er „Dein Geschenk wartet bei dir zu Hause.“
- Musik: „We Wish You a Merry Christmas“ als Orchesterstück (Paukenwirbel, Glockenspiel-Kaskade, Thema,
  Fanfare, Schlussakkord) einmal pro App-Start, danach geht es nahtlos in den Hauptteil über, der in
  Schleife läuft. Volle Lautstärke, geregelt wird nur am Handy. Vor einer Tür spielt dasselbe Stück leiser.
  Der Lautsprecher-Knopf schaltet nur stumm: Die Musik läuft weiter und ist beim Einschalten an derselben
  Stelle wieder zu hören. Beim ersten Fest schaltet der Kalender den Ton ein, auch wenn er stumm war.
  Klang: `src/services/sound/orchestra.ts`.
- Figuren, Grüße und Sprüche: `src/features/finale/finaleCast.ts`.

## Inhalte austauschen

1. **Eingangsschlüssel ändern:** in `src/content/doors.ts` den `entryKey` der Tür anpassen. Bei
   `text` alle akzeptierten Schreibweisen in `acceptedAnswers` eintragen (Groß- und Kleinschreibung,
   Umlaute und Leerzeichen am Rand werden automatisch ignoriert).
2. **Challenge tauschen:** `challengeId` auf eine andere Id aus `src/challenges/registry.ts` setzen.
   Jede Challenge darf nur einmal vorkommen (der Inhaltstest prüft das).
3. **Neue Challenge bauen:** Ordner unter `src/challenges/` mit reiner Logik (`…Logic.ts`), Level-Daten
   (`…Level.ts`) und Ansicht (`…Challenge.tsx`), die `ChallengeProps` erfüllt. Ist das Spiel auch im
   Abenteuer nützlich, die Ansicht als parametrisierte `…Game.tsx` bauen und die Challenge nur als dünne
   Hülle mit den Level-Daten. In `registry.ts` mit `title`, `howTo` und `rule` eintragen: Jede Challenge
   hat eine Vorgabe (der Inhaltstest prüft das). Tests für die Logik ergänzen.
4. **Prüfen:** `npm run check`. Die Inhaltstests schlagen fehl, wenn eine Antwort, ein Fragment oder eine
   Challenge-Id nicht passt.

Ein bereits gespeicherter Fortschritt bleibt bei allen Änderungen erhalten: Gelöste Türen bleiben gelöst,
auch wenn ihr Inhalt getauscht wird.

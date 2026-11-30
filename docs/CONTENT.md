# Inhalte

## Die 24 Türen

| Tür | Eingangsschlüssel | Lösung | Challenge | Vorgabe | Fragment |
|---:|---|---|---|---|---|
| 1 | Fibonacci: 1, 1, 2, 3, 5, 8, ? | 13 | Weihnachts-Memory | – | Z4 |
| 2 | Gerade Zahlen: 2, 4, 6, 8, ? | 10 | Glockenspiel | kein falscher Ton | S7 |
| 3 | Verdoppeln: 3, 6, 12, 24, ? | 48 | Kugeln ausschalten | – | Z9 |
| 4 | Binäre Suche: Fragen für 1 bis 16 | 4 | Höher oder tiefer? | 7 Versuche | S2 |
| 5 | Fangfrage: Monate mit 28 Tagen | 12 | Kugel-Code knacken | 10 Versuche | Z1 |
| 6 | Rückwärts: NEBEL | LEBEN | Das Haus vom Nikolaus | – | S10 |
| 7 | Quadratzahlen: 1, 4, 9, 16, ? | 25 | Schiebepuzzle | – | Z12 |
| 8 | Buchstaben: A, C, E, G, ? | I | Weihnachtswort | 6 Versuche | S5 |
| 9 | Uhr: 22 Uhr + 5 Stunden | 3 | Drei gewinnt | nicht verlieren | Z6 |
| 10 | Römisch: XII + XII | 24 / XXIV | Sterne zählen | keine falsche Antwort | S1 |
| 11 | Lichterkette: Lampen für 6 | 4 und 2 an | Lichterkette | 60 Sekunden | Z3 |
| 12 | Fangfrage: 5 Kerzen, 2 ausgepustet | 2 | Das letzte Plätzchen | nicht verlieren | S8 |
| 13 | Zweierpotenzen: 1, 2, 4, 8, 16, ? | 32 | Geschenketurm | max. 20 Züge | Z10 |
| 14 | Versteckte Zahl in WEIHNACHTSBAUM | 8 / ACHT | Geschenke schieben | – | S4 |
| 15 | Sortieren: 7 3 9 1 | 1379 | Die dunkle Höhle | kein unsicherer Platz | Z7 |
| 16 | Primzahlen: 2, 3, 5, 7, 11, ? | 13 | Kugeln sortieren | genau 6 Tausche | S11 |
| 17 | Caesar +1: TDIOFF | SCHNEE | Das Geheimrad | – | Z2 |
| 18 | Aussagenlogik: wahr UND NICHT falsch | wahr | Sterne und Schneeflocken | – | S6 |
| 19 | Dreieckszahlen: 1, 3, 6, 10, ? | 15 | Der Schaltkreis | – | Z11 |
| 20 | Quersumme von 2026 | 10 | Bilderrätsel | – | S3 |
| 21 | Fangfrage: Schlitten und Glocke | 5 (Cent) | Glühwein abmessen | – | Z5 |
| 22 | Kubikzahlen: 1, 8, 27, ? | 64 | Kronen (Queens 9×9) | – | S9 |
| 23 | Fangfrage: Schneedecke | 23 | Die Brücke bei Nacht | max. 17 Minuten | Z8 |
| 24 | Nonogramm aus allen Fragmenten | Schloss | Das letzte Schloss | 3 Versuche | Schlosscode |

Die Fragmente sind die Zeilen- (`Z`) und Spaltenhinweise (`S`) des 12 × 11-Nonogramms aus
`src/content/finale.ts`. Ihr Text wird automatisch aus dem Bild berechnet.

## Lösungen der Challenges (zum Testen)

| Challenge | Lösung |
|---|---|
| Haus vom Nikolaus | an einer unteren Ecke starten, z. B. unten links → unten rechts → oben rechts → oben links → unten links → oben rechts → Dach → oben links → unten rechts |
| Höher oder tiefer? | immer die Mitte des möglichen Bereichs tippen |
| Das letzte Plätzchen | immer so nehmen, dass 13, 9, 5 oder 1 Plätzchen übrig bleiben (erster Zug: 2) |
| Geschenketurm | 15 Züge sind das Minimum |
| Die dunkle Höhle | jeder Neue stellt sich genau an die Grenze zwischen Schwarz und Weiß, sonst ans Ende |
| Kugeln sortieren | nur Paare tauschen, bei denen die größere Zahl links steht |
| Das Geheimrad | Verschiebung 7 → FROHE WEIHNACHTEN |
| Der Schaltkreis | A an, B aus, C an, D an |
| Glühwein abmessen | 5 l füllen → in 3 l gießen → 3 l leeren → 5 l → 3 l → 5 l füllen → in 3 l gießen (4 l bleiben) |
| Kronen | Spalten je Zeile (1-basiert): 9, 4, 6, 8, 2, 7, 1, 3, 5 |
| Die Brücke bei Nacht | 1+2 hin, 1 zurück, 5+10 hin, 2 zurück, 1+2 hin = 17 min |
| Das letzte Schloss | 042 |

## Inhalte austauschen

1. **Eingangsschlüssel ändern:** in `src/content/doors.ts` den `entryKey` der Tür anpassen. Bei
   `text` alle akzeptierten Schreibweisen in `acceptedAnswers` eintragen (Groß- und Kleinschreibung,
   Umlaute und Leerzeichen am Rand werden automatisch ignoriert).
2. **Challenge tauschen:** `challengeId` auf eine andere Id aus `src/challenges/registry.ts` setzen.
   Jede Challenge darf nur einmal vorkommen (der Inhaltstest prüft das).
3. **Neue Challenge bauen:** Ordner unter `src/challenges/` mit reiner Logik (`…Logic.ts`) und Ansicht
   (`…Challenge.tsx`), die `ChallengeProps` erfüllt. In `registry.ts` mit `title`, `howTo` und optional
   `rule` eintragen. Tests für die Logik ergänzen.
4. **Prüfen:** `npm run check`. Die Inhaltstests schlagen fehl, wenn eine Antwort, ein Fragment oder eine
   Challenge-Id nicht passt.

Ein bereits gespeicherter Fortschritt bleibt bei allen Änderungen erhalten: Gelöste Türen bleiben gelöst,
auch wenn ihr Inhalt getauscht wird.

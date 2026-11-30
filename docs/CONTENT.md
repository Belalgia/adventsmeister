# Inhalte

## Die 24 Türen

Die Eingangsschlüssel haben bewusst keinen Titel: Worum es geht, soll man selbst herausfinden.
Die Spalte „Thema“ ist nur für dich.

| Tür | Thema | Eingangsschlüssel | Lösung | Challenge | Vorgabe | Fragment |
|---:|---|---|---|---|---|---|
| 1 | Fibonacci | 21, 34, 55, 89, ? | 144 | Weihnachts-Memory | höchstens 8 Fehlgriffe | Z4 |
| 2 | gerade Zahlen | 2, 4, 6, 8, ? | 10 | Glockenspiel | kein falscher Ton | S7 |
| 3 | Verdoppeln | 3, 6, 12, 24, ? | 48 | Kugeln ausschalten | höchstens 6 Züge | Z9 |
| 4 | binäre Suche | Fragen für 1 bis 16 | 4 | Höher oder tiefer? | 7 Versuche | S2 |
| 5 | Fangfrage | Monate mit 28 Tagen | 12 | Kugel-Code knacken | 10 Versuche | Z1 |
| 6 | rückwärts | NEBEL rückwärts gelesen? | LEBEN | Das Haus vom Nikolaus | nicht festfahren | S10 |
| 7 | Quadratzahlen | 1, 4, 9, 16, ? | 25 | Schiebepuzzle | höchstens 40 Züge | Z12 |
| 8 | Buchstabenfolge | A, C, E, G, ? | I | Weihnachtswort | 6 Versuche | S5 |
| 9 | Uhrzeit | 22 Uhr + 5 Stunden | 3 | Drei gewinnt | nicht verlieren | Z6 |
| 10 | römische Zahlen | XII + XII | 24 / XXIV | Sterne zählen | keine falsche Antwort | S1 |
| 11 | Binärzahlen | Lampen für 6 | 4 und 2 an | Lichterkette | 60 Sekunden | Z3 |
| 12 | Fangfrage | 5 Kerzen, 2 ausgepustet | 2 | Das letzte Plätzchen | nicht verlieren | S8 |
| 13 | Zweierpotenzen | 1, 2, 4, 8, 16, ? | 32 | Geschenketurm | höchstens 20 Züge | Z10 |
| 14 | versteckte Zahl | WEIHNACHTSBAUM | 8 / ACHT | Geschenke schieben | höchstens 35 Schritte | S4 |
| 15 | Sortieren | 7 3 9 1 aufsteigend | 1379 | Die Wichtel aus der dunklen Höhle | kein unsicherer Platz | Z7 |
| 16 | Primzahlen | 23, 29, 31, 37, ? | 41 | Kugeln sortieren | genau 6 Tausche | S11 |
| 17 | Caesar +1 | AJNUTUFSO | ZIMTSTERN | Das Geheimrad | höchstens 10 Drehungen | Z2 |
| 18 | Aussagenlogik | wahr UND NICHT falsch | wahr | Sterne und Schneeflocken | 3 Minuten | S6 |
| 19 | Dreieckszahlen | 1, 3, 6, 10, ? | 15 | Der Schaltkreis | 3 × Strom einschalten | Z11 |
| 20 | Quersumme | Quersumme von 2026 | 10 | Bilderrätsel (10 × 10, Geschenk) | beim 3. Fehler vorbei | S3 |
| 21 | Fangfrage | Schlitten und Glocke | 5 (Cent) | Glühwein abmessen | höchstens 8 Schritte | Z5 |
| 22 | Kubikzahlen | 1, 8, 27, ? | 64 | Weihnachtsmützen (Queens 9 × 9) | 3 Minuten | S9 |
| 23 | Fangfrage | Schneedecke | 23 | Die Brücke bei Nacht | 17 Brücken-Minuten, 3 Minuten | Z8 |
| 24 | Nonogramm | das große Bild | Schloss | Heiligabend: Die Nacht des Schlittens | je Station eigene | Schlosscode |

Die Fragmente sind die Zeilen- (`Z`) und Spaltenhinweise (`S`) des 12 × 11-Nonogramms aus
`src/content/finale.ts`. Ihr Text wird automatisch aus dem Bild berechnet. An Tür 24 erscheinen die
Hinweise aller gelösten Türen von selbst neben ihrer Zeile oder Spalte (im Admin-Modus alle).

## Lösungen der Challenges (zum Testen)

| Challenge | Lösung |
|---|---|
| Haus vom Nikolaus | an einer unteren Ecke starten, z. B. unten links → unten rechts → oben rechts → oben links → unten links → oben rechts → Dach → oben links → unten rechts |
| Höher oder tiefer? | immer die Mitte des möglichen Bereichs tippen |
| Kugeln ausschalten | die drei Kugeln auf der Diagonale von oben links nach unten rechts antippen |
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

### Tür 24: Heiligabend, die Nacht des Schlittens

Vier Stationen, jede gibt eine Ziffer des Schlosscodes frei. Geschaffte Stationen werden gespeichert
(Checkpoint); scheitert ein Teil, beginnt nach der Wartezeit nur diese Station von vorn.

| Station | Teile | Lösung |
|---|---|---|
| 1 Werkstatt | Caesar-Notiz (höchstens 8 Drehungen), Krüge 4 l / 9 l → 6 l (höchstens 10 Schritte) | 6-mal nach rechts drehen → WIR BRAUCHEN SECHS LITER PUNSCH; 9 l füllen → in 4 l → 4 l leeren → in 4 l → 4 l leeren → 1 l in 4 l → 9 l füllen → in 4 l gießen (6 l bleiben) |
| 2 Eisfluss | Höhle mit 12 Wichteln, Brücke mit 5 Wichteln (1/3/6/8/12, höchstens 29 Brücken-Minuten, 4 Minuten) | Höhle wie Tür 15; Brücke: 1+3 hin, 1 zurück, 8+12 hin, 3 zurück, 1+3 hin, 1 zurück, 1+6 hin = 29 |
| 3 Rentierstall | Schaltkasten (3 Versuche), Lichterkette 4 × 4 (höchstens 10 Züge), Glockenspiel bis 8 Töne | A aus, B aus, C an, D an, E aus, F an; Lichterkette: Kugeln 3, 5, 7, 12, 14 (zeilenweise von 1 gezählt); Glockenspiel nachspielen |
| 4 Abflug | Geschenkestapel mit 5 Geschenken (höchstens 40 Züge), Plätzchen-Duell 23 / 1 bis 4 | Stapel in 31 Zügen wie Tür 13; Duell: erst 2 nehmen, dann immer auf 5 ergänzen (21, 16, 11, 6, 1 übrig lassen) |

Die Figuren sprechen die Beschenkte mit Namen an. Der Name kommt zur Laufzeit aus dem verschlüsselten
Tresor; im Text steht nur der Platzhalter `{name}`. Die Geschichte liegt in
`src/challenges/adventure/adventureStory.ts`, die Spielparameter in `adventureLevels.ts`.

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

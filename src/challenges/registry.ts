import type { ChallengeDefinition } from '../domain/types.ts';
import { BallSortChallenge } from './ballSort/BallSortChallenge.tsx';
import { BALL_SORT_MAX_SWAPS } from './ballSort/ballSortLevel.ts';
import { BridgeChallenge } from './bridge/BridgeChallenge.tsx';
import { BRIDGE_LIMIT } from './bridge/bridgeLevel.ts';
import { CaesarWheelChallenge } from './caesarWheel/CaesarWheelChallenge.tsx';
import { CaveHatsChallenge } from './caveHats/CaveHatsChallenge.tsx';
import { CircuitChallenge } from './circuit/CircuitChallenge.tsx';
import { HanoiChallenge } from './hanoi/HanoiChallenge.tsx';
import { HigherLowerChallenge } from './higherLower/HigherLowerChallenge.tsx';
import { JugsChallenge } from './jugs/JugsChallenge.tsx';
import { LightChainChallenge } from './lightChain/LightChainChallenge.tsx';
import { LightsOutChallenge } from './lightsOut/LightsOutChallenge.tsx';
import { LockCodeChallenge } from './lockCode/LockCodeChallenge.tsx';
import { LOCK_CODE_ATTEMPTS } from './lockCode/lockCodeLevel.ts';
import { MastermindChallenge } from './mastermind/MastermindChallenge.tsx';
import { MemoryChallenge } from './memory/MemoryChallenge.tsx';
import { MiniNonogramChallenge } from './miniNonogram/MiniNonogramChallenge.tsx';
import { NikolausHouseChallenge } from './nikolausHouse/NikolausHouseChallenge.tsx';
import { NimChallenge } from './nim/NimChallenge.tsx';
import { QueensChallenge } from './queens/QueensChallenge.tsx';
import { SimonChallenge } from './simon/SimonChallenge.tsx';
import { SlidingPuzzleChallenge } from './slidingPuzzle/SlidingPuzzleChallenge.tsx';
import { SokobanChallenge } from './sokoban/SokobanChallenge.tsx';
import { StarFlashChallenge } from './starFlash/StarFlashChallenge.tsx';
import { TakuzuChallenge } from './takuzu/TakuzuChallenge.tsx';
import { TicTacToeChallenge } from './ticTacToe/TicTacToeChallenge.tsx';
import { WordGuessChallenge } from './wordGuess/WordGuessChallenge.tsx';

/**
 * All available challenges, keyed by id. Doors reference challenges by id only,
 * so a challenge can be swapped by changing one id in src/content/doors.ts.
 */
const CHALLENGES: readonly ChallengeDefinition[] = [
  {
    id: 'memory',
    title: 'Weihnachts-Memory',
    howTo: 'Decke zwei Karten auf. Gleiche Motive bleiben offen. Finde alle Paare.',
    Component: MemoryChallenge,
  },
  {
    id: 'simon',
    title: 'Glockenspiel',
    howTo: 'Die Glocken klingen in einer Reihenfolge. Tippe sie genauso nach. Jede Runde kommt ein Ton dazu.',
    rule: 'Ein falscher Ton beendet den Versuch.',
    Component: SimonChallenge,
  },
  {
    id: 'lightsOut',
    title: 'Kugeln ausschalten',
    howTo: 'Ein Tipp schaltet eine Kugel und ihre direkten Nachbarn um. Schalte alle Kugeln aus.',
    Component: LightsOutChallenge,
  },
  {
    id: 'higherLower',
    title: 'Höher oder tiefer?',
    howTo: 'Der Wichtel denkt sich eine Zahl von 1 bis 100. Nach jedem Tipp sagt er "höher" oder "tiefer". Tipp: Halbiere immer den Bereich.',
    rule: 'Du hast 7 Versuche.',
    Component: HigherLowerChallenge,
  },
  {
    id: 'mastermind',
    title: 'Kugel-Code knacken',
    howTo: 'Errate die Reihenfolge von 4 verschiedenfarbigen Kugeln. ● heißt: richtige Farbe am richtigen Platz. ○ heißt: richtige Farbe, falscher Platz.',
    rule: 'Du hast 10 Versuche.',
    Component: MastermindChallenge,
  },
  {
    id: 'nikolausHouse',
    title: 'Das Haus vom Nikolaus',
    howTo: 'Zeichne das Haus in einem Zug: Tippe Punkt für Punkt, jede Linie genau einmal, ohne abzusetzen.',
    Component: NikolausHouseChallenge,
  },
  {
    id: 'slidingPuzzle',
    title: 'Schiebepuzzle',
    howTo: 'Schiebe die Plättchen in die Lücke, bis sie von 1 bis 8 sortiert sind.',
    Component: SlidingPuzzleChallenge,
  },
  {
    id: 'wordGuess',
    title: 'Weihnachtswort',
    howTo: 'Errate das Wort mit 5 Buchstaben. Grün: richtiger Buchstabe am richtigen Platz. Gold: Buchstabe kommt vor, aber woanders.',
    rule: 'Du hast 6 Versuche.',
    Component: WordGuessChallenge,
  },
  {
    id: 'ticTacToe',
    title: 'Drei gewinnt',
    howTo: 'Spiele gegen den Wichtel. Wer zuerst drei in einer Reihe hat, gewinnt. Unentschieden zählt auch.',
    rule: 'Verlierst du, ist der Versuch vorbei.',
    Component: TicTacToeChallenge,
  },
  {
    id: 'starFlash',
    title: 'Sterne zählen',
    howTo: 'Die Sterne leuchten nur ganz kurz auf. Zähle sie. Drei Runden.',
    rule: 'Eine falsche Antwort beendet den Versuch.',
    Component: StarFlashChallenge,
  },
  {
    id: 'lightChain',
    title: 'Lichterkette',
    howTo: 'Schalte die Lampen so, dass ihre Werte zusammen die gesuchte Zahl ergeben. Fünf Zahlen nacheinander.',
    rule: 'Du hast 60 Sekunden für alle fünf Zahlen.',
    Component: LightChainChallenge,
  },
  {
    id: 'nim',
    title: 'Das letzte Plätzchen',
    howTo: 'Ihr nehmt abwechselnd 1, 2 oder 3 Plätzchen vom Teller. Wer das letzte nehmen muss, verliert. Du beginnst.',
    rule: 'Verlierst du, ist der Versuch vorbei.',
    Component: NimChallenge,
  },
  {
    id: 'hanoi',
    title: 'Geschenketurm',
    howTo: 'Bringe den Turm nach rechts. Immer nur ein Geschenk bewegen, und nie ein großes auf ein kleines.',
    rule: 'Du hast höchstens 20 Züge.',
    Component: HanoiChallenge,
  },
  {
    id: 'sokoban',
    title: 'Geschenke schieben',
    howTo: 'Schiebe beide Geschenke auf die goldenen Punkte. Geschenke lassen sich nur schieben, nicht ziehen.',
    Component: SokobanChallenge,
  },
  {
    id: 'caveHats',
    title: 'Die dunkle Höhle',
    howTo: 'Gefangene kommen nacheinander aus der Höhle. Niemand kennt seine eigene Hutfarbe, sieht aber die der anderen. Am Ende sollen alle schwarzen und alle weißen Hüte nebeneinander stehen. Wohin stellt sich jeder Neue?',
    rule: 'Ein Platz, der die Reihe durcheinanderbringen könnte, beendet den Versuch.',
    Component: CaveHatsChallenge,
  },
  {
    id: 'ballSort',
    title: 'Kugeln sortieren',
    howTo: 'Sortiere die Kugeln von 1 bis 6. Du darfst nur direkte Nachbarn tauschen.',
    rule: `Du hast genau ${BALL_SORT_MAX_SWAPS} Tausche, keinen mehr.`,
    Component: BallSortChallenge,
  },
  {
    id: 'caesarWheel',
    title: 'Das Geheimrad',
    howTo: 'Die Botschaft wurde mit einer Verschiebung verschlüsselt. Drehe das Rad, bis sie lesbar wird.',
    Component: CaesarWheelChallenge,
  },
  {
    id: 'takuzu',
    title: 'Sterne und Schneeflocken',
    howTo: 'Fülle das Raster: In jeder Zeile und Spalte gleich viele ★ und ❄, nie drei gleiche nebeneinander, und keine zwei Zeilen oder Spalten sind gleich.',
    Component: TakuzuChallenge,
  },
  {
    id: 'circuit',
    title: 'Der Schaltkreis',
    howTo: 'Stelle die Schalter so, dass Stern, Kerze und Baum gleichzeitig leuchten.',
    Component: CircuitChallenge,
  },
  {
    id: 'miniNonogram',
    title: 'Bilderrätsel',
    howTo: 'Die Zahlen sagen, wie viele Felder in einer Zeile oder Spalte zusammenhängend ausgemalt sind. Male das Bild.',
    Component: MiniNonogramChallenge,
  },
  {
    id: 'jugs',
    title: 'Glühwein abmessen',
    howTo: 'Du hast einen 3-Liter- und einen 5-Liter-Krug. Fülle, leere und gieße um, bis genau 4 Liter in einem Krug sind.',
    Component: JugsChallenge,
  },
  {
    id: 'queens',
    title: 'Kronen',
    howTo: 'Setze 9 Kronen: eine pro Zeile, eine pro Spalte, eine pro Farbfeld. Kronen dürfen sich nicht berühren, auch nicht diagonal. Tippen: X · Doppeltipp: Krone · Streichen: viele X.',
    Component: QueensChallenge,
  },
  {
    id: 'bridge',
    title: 'Die Brücke bei Nacht',
    howTo: 'Vier Wichtel müssen über die Brücke. Höchstens zwei gehen zusammen, immer mit der Laterne, im Tempo des Langsameren.',
    rule: `Alle müssen in höchstens ${BRIDGE_LIMIT} Minuten drüben sein.`,
    Component: BridgeChallenge,
  },
  {
    id: 'lockCode',
    title: 'Das letzte Schloss',
    howTo: 'Finde den dreistelligen Code mithilfe der Hinweise.',
    rule: `Du hast ${LOCK_CODE_ATTEMPTS} Versuche.`,
    Component: LockCodeChallenge,
  },
];

const BY_ID = new Map(CHALLENGES.map((challenge) => [challenge.id, challenge]));

export function getChallenge(id: string): ChallengeDefinition {
  const challenge = BY_ID.get(id);
  if (!challenge) {
    throw new Error(`Unknown challenge id "${id}".`);
  }
  return challenge;
}

export function allChallengeIds(): string[] {
  return CHALLENGES.map((challenge) => challenge.id);
}

import type { ChallengeDefinition } from '../domain/types.ts';
import { AdventureChallenge } from './adventure/AdventureChallenge.tsx';
import { BallSortChallenge } from './ballSort/BallSortChallenge.tsx';
import { BALL_SORT_MAX_SWAPS } from './ballSort/ballSortLevel.ts';
import { BridgeChallenge } from './bridge/BridgeChallenge.tsx';
import { BRIDGE_LIMIT } from './bridge/bridgeLevel.ts';
import { CaesarWheelChallenge } from './caesarWheel/CaesarWheelChallenge.tsx';
import { CAESAR_MAX_TURNS } from './caesarWheel/caesarWheelLevel.ts';
import { CaveHatsChallenge } from './caveHats/CaveHatsChallenge.tsx';
import { CAVE_ELVES } from './caveHats/caveHatsLevel.ts';
import { CircuitChallenge } from './circuit/CircuitChallenge.tsx';
import { CIRCUIT_LEVEL } from './circuit/circuitLevel.ts';
import { HanoiChallenge } from './hanoi/HanoiChallenge.tsx';
import { HigherLowerChallenge } from './higherLower/HigherLowerChallenge.tsx';
import { JugsChallenge } from './jugs/JugsChallenge.tsx';
import { JUGS_MAX_STEPS } from './jugs/jugsLevel.ts';
import { LightChainChallenge } from './lightChain/LightChainChallenge.tsx';
import { LightsOutChallenge } from './lightsOut/LightsOutChallenge.tsx';
import { LIGHTS_OUT_LEVEL } from './lightsOut/lightsOutLevel.ts';
import { MastermindChallenge } from './mastermind/MastermindChallenge.tsx';
import { MemoryChallenge } from './memory/MemoryChallenge.tsx';
import { MEMORY_MAX_MISMATCHES } from './memory/memoryLevel.ts';
import { FrostChallenge } from './frost/FrostChallenge.tsx';
import { FROST_LEVEL } from './frost/frostLevel.ts';
import { Match3Challenge } from './match3/Match3Challenge.tsx';
import { MATCH3_LEVEL, MATCH3_PIECES } from './match3/match3Level.ts';
import { PaperSnowflakeChallenge } from './paperSnowflake/PaperSnowflakeChallenge.tsx';
import { PAPER_SNOWFLAKE_MAX_MISTAKES, PAPER_SNOWFLAKE_QUARTERS } from './paperSnowflake/paperSnowflakeLevel.ts';
import { SnowballChallenge } from './snowball/SnowballChallenge.tsx';
import { SNOWBALL_COURSE } from './snowball/snowballLevel.ts';
import { IceSlideChallenge } from './iceSlide/IceSlideChallenge.tsx';
import { ICE_SLIDE_MAX_MOVES } from './iceSlide/iceSlideLevel.ts';
import { KnightTourChallenge } from './knightTour/KnightTourChallenge.tsx';
import { KNIGHT_TOUR_LEVEL } from './knightTour/knightTourLevel.ts';
import { PipesChallenge } from './pipes/PipesChallenge.tsx';
import { PIPES_LEVEL } from './pipes/pipesLevel.ts';
import { ReindeerPathChallenge } from './reindeerPath/ReindeerPathChallenge.tsx';
import { REINDEER_PATH_LEVEL } from './reindeerPath/reindeerPathLevel.ts';
import { RunLengthChallenge } from './runLength/RunLengthChallenge.tsx';
import { RUN_LENGTH_MAX_MISTAKES, RUN_LENGTH_PICTURE } from './runLength/runLengthLevel.ts';
import { TreeDecorChallenge } from './treeDecor/TreeDecorChallenge.tsx';
import { TREE_DECOR_MAX_WRONG_TAPS, TREE_DECOR_TREES } from './treeDecor/treeDecorLevel.ts';
import { MysteryChallenge } from './mystery/MysteryChallenge.tsx';
import { MYSTERY_CASE } from './mystery/mysteryLevel.ts';
import { MiniNonogramChallenge, TreeNonogramChallenge } from './miniNonogram/MiniNonogramChallenge.tsx';
import { MirrorBeamChallenge } from './mirrorBeam/MirrorBeamChallenge.tsx';
import { MIRROR_BEAM_LEVEL } from './mirrorBeam/mirrorBeamLevel.ts';
import { MINI_NONOGRAM_LEVEL, TREE_NONOGRAM_LEVEL } from './miniNonogram/miniNonogramLevel.ts';
import { NikolausHouseChallenge } from './nikolausHouse/NikolausHouseChallenge.tsx';
import { NimChallenge } from './nim/NimChallenge.tsx';
import { QueensChallenge } from './queens/QueensChallenge.tsx';
import { SimonChallenge } from './simon/SimonChallenge.tsx';
import { totalRounds } from './simon/simonLogic.ts';
import { SONG_SIMON_CONFIG } from './simon/simonSong.ts';
import { SlidingPuzzleChallenge } from './slidingPuzzle/SlidingPuzzleChallenge.tsx';
import { SLIDING_MAX_MOVES } from './slidingPuzzle/slidingLevel.ts';
import { SnowCatchChallenge } from './snowCatch/SnowCatchChallenge.tsx';
import { SoundStoryChallenge } from './soundStory/SoundStoryChallenge.tsx';
import { SOUND_STORY_LEVEL } from './soundStory/soundStoryLevel.ts';
import { SNOW_CATCH_LEVEL } from './snowCatch/snowCatchLevel.ts';
import { SokobanChallenge } from './sokoban/SokobanChallenge.tsx';
import { SOKOBAN_MAX_STEPS } from './sokoban/sokobanLevel.ts';
import { StarFlashChallenge } from './starFlash/StarFlashChallenge.tsx';
import { STAR_FLASH_LEVEL } from './starFlash/starFlashLevel.ts';
import { TakuzuChallenge } from './takuzu/TakuzuChallenge.tsx';
import { ZoomOutChallenge } from './zoomOut/ZoomOutChallenge.tsx';
import { ZOOM_OUT_LEVEL } from './zoomOut/zoomOutLevel.ts';
import { TicTacToeChallenge } from './ticTacToe/TicTacToeChallenge.tsx';
import { WordGuessChallenge } from './wordGuess/WordGuessChallenge.tsx';

/**
 * All available challenges, keyed by id. Doors reference challenges by id only,
 * so a challenge can be swapped by changing one id in src/content/doors.ts.
 */
const CHALLENGES: readonly ChallengeDefinition[] = [
  {
    id: 'snowCatch',
    title: 'Schneeflocken fangen',
    howTo: 'Tippe die fallenden Schneeflocken an, bevor sie den Boden berühren.',
    rule: `Fange ${SNOW_CATCH_LEVEL.target} Schneeflocken in ${SNOW_CATCH_LEVEL.durationMs / 1000} Sekunden.`,
    Component: SnowCatchChallenge,
  },
  {
    id: 'zoomOut',
    title: 'Was wird das?',
    howTo: 'Du siehst zuerst nur einen winzigen Ausschnitt, dann wird das Bild immer größer. Tippe an, was es ist.',
    rule: `Erkenne alle ${ZOOM_OUT_LEVEL.rounds} Bilder in ${ZOOM_OUT_LEVEL.durationMs / 1000} Sekunden. Höchstens ${ZOOM_OUT_LEVEL.maxMistakes} falscher Tipp.`,
    Component: ZoomOutChallenge,
  },
  {
    id: 'treeNonogram',
    title: 'Das kleine Bild',
    howTo:
      'Die Zahl neben einer Zeile sagt, wie viele Kästchen dort direkt nebeneinander ausgemalt sind. Die Zahl über einer Spalte sagt dasselbe von oben nach unten. Tippen: leer → ausmalen → ×.',
    rule: `${(TREE_NONOGRAM_LEVEL.timeLimitMs ?? 0) / 60_000} Minuten. Beim ${TREE_NONOGRAM_LEVEL.maxMistakes}. Feld, das nicht zum Bild gehört, ist der Versuch vorbei.`,
    Component: TreeNonogramChallenge,
  },
  {
    id: 'mirrorBeam',
    title: 'Lichtstrahl',
    howTo: 'Die Laterne schickt einen Lichtstrahl ins Feld. Tippe einen Spiegel an, um ihn zu drehen. Lenke das Licht zum Stern.',
    rule: `Höchstens ${MIRROR_BEAM_LEVEL.maxFlips} Drehungen.`,
    Component: MirrorBeamChallenge,
  },
  {
    id: 'soundStory',
    title: 'Klanggeschichte',
    howTo:
      'Hör dir zuerst alle Geräusche an. Dann erzählt eine Geschichte nur mit Geräuschen. Tippe sie danach in der Reihenfolge an, in der du sie gehört hast.',
    rule: `${SOUND_STORY_LEVEL.roundLengths.length} Geschichten. Du darfst dich ${SOUND_STORY_LEVEL.maxMistakes}-mal vertun, danach hörst du die Geschichte noch einmal.`,
    // Silence: the noises have to be heard.
    music: 'none',
    Component: SoundStoryChallenge,
  },
  {
    id: 'frost',
    title: 'Gefrorenes Fenster',
    howTo:
      'Das Fenster ist zugefroren. Wisch mit dem Finger frei, was dahinter ist. Der Föhn taut ein großes Stück auf einmal frei. Aber Vorsicht: Das Eis wächst nach.',
    rule: `Erkenne ${FROST_LEVEL.rounds} Bilder in ${FROST_LEVEL.durationMs / 1000} Sekunden. Höchstens ${FROST_LEVEL.maxMistakes} falscher Tipp, ${FROST_LEVEL.dryerUses}-mal Föhn pro Bild.`,
    Component: FrostChallenge,
  },
  {
    id: 'match3',
    title: 'Plätzchenblech',
    howTo: 'Tausche zwei Nachbarn, sodass drei oder mehr Gleiche in einer Reihe stehen. Wischen oder nacheinander antippen.',
    rule: `Sammle ${MATCH3_LEVEL.target} ${MATCH3_PIECES[MATCH3_LEVEL.targetKind]} in ${MATCH3_LEVEL.maxMoves} Zügen.`,
    Component: Match3Challenge,
  },
  {
    id: 'paperSnowflake',
    title: 'Schneeflocke ausschneiden',
    howTo: 'Ein Blatt wurde zweimal gefaltet und dann ausgeschnitten. Welches Muster siehst du, wenn du es wieder aufklappst?',
    rule: `${PAPER_SNOWFLAKE_QUARTERS.length} Blätter. Höchstens ${PAPER_SNOWFLAKE_MAX_MISTAKES} falsche Antwort.`,
    Component: PaperSnowflakeChallenge,
  },
  {
    id: 'snowball',
    title: 'Schneeball durch Tore',
    howTo: 'Der Schneeball rollt von allein den Hang hinunter und wird dabei größer. Lenke ihn mit dem Finger nach links und rechts durch alle Tore.',
    rule: `Alle ${SNOWBALL_COURSE.gates.length} Tore ohne Pfosten zu berühren. Du hast ${SNOWBALL_COURSE.tries} Versuche.`,
    Component: SnowballChallenge,
  },
  {
    id: 'treeDecor',
    title: 'Baum schmücken',
    howTo: 'Beim Schmücken sind Fehler passiert. Tippe jeden Schmuck an, der gegen eine der Regeln verstößt.',
    rule: `${TREE_DECOR_TREES.length} Bäume. Höchstens ${TREE_DECOR_MAX_WRONG_TAPS} Fehlgriffe.`,
    Component: TreeDecorChallenge,
  },
  {
    id: 'reindeerPath',
    title: 'Rentierpfad',
    howTo:
      'Zieh mit dem Finger einen Weg, der durch jedes Feld genau einmal führt. Er beginnt bei 1 und kommt an den Zahlen der Reihe nach vorbei.',
    rule: `${REINDEER_PATH_LEVEL.timeLimitMs / 60_000} Minuten.`,
    Component: ReindeerPathChallenge,
  },
  {
    id: 'pipes',
    title: 'Kakao für alle',
    howTo: 'Tippe ein Rohr an, um es zu drehen. Der heiße Kakao soll von der Kanne oben links bis in die Tasse unten rechts fließen.',
    rule: `Höchstens ${PIPES_LEVEL.maxTurns} Drehungen.`,
    Component: PipesChallenge,
  },
  {
    id: 'runLength',
    title: 'Kodieren',
    howTo:
      'Schreib jede Zeile des Bildes als Zahlencode: abwechselnd, wie viele weiße und wie viele grüne Kästchen nebeneinander liegen, immer mit Weiß beginnend. Beispiel: □■■□□□■□ ist 1 2 3 1 1. Beginnt die Zeile grün, steht vorne eine 0.',
    rule: `${RUN_LENGTH_PICTURE.length} Zeilen. Du darfst dich ${RUN_LENGTH_MAX_MISTAKES}-mal vertun.`,
    Component: RunLengthChallenge,
  },
  {
    id: 'iceSlide',
    title: 'Eis-Rutsch-Labyrinth',
    howTo: 'Schubs den Schlitten mit den Pfeilen oder per Wischen. Er rutscht, bis er an einen Stein oder Rand stößt. Bring ihn in die Hütte.',
    rule: `Höchstens ${ICE_SLIDE_MAX_MOVES} Züge.`,
    Component: IceSlideChallenge,
  },
  {
    id: 'knightTour',
    title: 'Rentiersprung',
    howTo:
      'Das Rentier springt wie ein Springer beim Schach: zwei Felder geradeaus und eins zur Seite. Es soll jedes Feld genau einmal betreten.',
    rule: `Alle ${KNIGHT_TOUR_LEVEL.size * KNIGHT_TOUR_LEVEL.size} Felder. Du darfst höchstens ${KNIGHT_TOUR_LEVEL.maxUndos}-mal einen Sprung zurücknehmen.`,
    Component: KnightTourChallenge,
  },
  {
    id: 'mystery',
    title: 'Der Weihnachtskrimi',
    howTo:
      'Füll die Tabelle aus: Wäre der Satz wahr oder falsch, wenn dieser Wichtel der Dieb wäre? Tippen wechselt zwischen wahr, falsch und leer. Stimmt die Tabelle, darfst du den Dieb nennen.',
    rule: `${MYSTERY_CASE.timeLimitMs / 60_000} Minuten. Die Tabelle darfst du ${MYSTERY_CASE.maxChecks}-mal prüfen, den Dieb nennst du nur einmal.`,
    Component: MysteryChallenge,
  },
  {
    id: 'memory',
    title: 'Weihnachts-Memory',
    howTo: 'Decke zwei Karten auf. Gleiche Motive bleiben offen. Finde alle Paare.',
    rule: `Du darfst dich höchstens ${MEMORY_MAX_MISMATCHES}-mal vertun.`,
    Component: MemoryChallenge,
  },
  {
    id: 'simon',
    title: 'Glockenspiel',
    howTo: 'Die Glocken spielen ein Lied. Tippe sie genauso nach. Jede Runde kommt ein Ton dazu.',
    rule: `${totalRounds(SONG_SIMON_CONFIG)} Runden. Du darfst dich ${SONG_SIMON_CONFIG.maxMistakes ?? 0}-mal vertun, danach hörst du die Runde noch einmal.`,
    // Silence: the bells have to be heard.
    music: 'none',
    Component: SimonChallenge,
  },
  {
    id: 'lightsOut',
    title: 'Kugeln ausschalten',
    howTo: 'Ein Tipp schaltet eine Kugel und ihre direkten Nachbarn um. Schalte alle Kugeln aus.',
    rule: `${(LIGHTS_OUT_LEVEL.timeLimitMs ?? 0) / 1000} Sekunden und höchstens ${LIGHTS_OUT_LEVEL.maxMoves} Züge.`,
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
    rule: 'Fährst du dich fest, ist der Versuch vorbei.',
    Component: NikolausHouseChallenge,
  },
  {
    id: 'slidingPuzzle',
    title: 'Schiebepuzzle',
    howTo: 'Schiebe die Plättchen in die Lücke, bis sie von 1 bis 8 sortiert sind.',
    rule: `Du hast höchstens ${SLIDING_MAX_MOVES} Züge.`,
    Component: SlidingPuzzleChallenge,
  },
  {
    id: 'wordGuess',
    title: 'Weihnachtswort',
    howTo: 'Errate das weihnachtliche Wort mit 7 Buchstaben. Grün: richtiger Buchstabe am richtigen Platz. Gold: Buchstabe kommt vor, aber woanders.',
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
    howTo: 'Die Sterne leuchten nur ganz kurz auf. Zähle sie.',
    rule: `${STAR_FLASH_LEVEL.rounds} Runden mit ${STAR_FLASH_LEVEL.minStars} bis ${STAR_FLASH_LEVEL.maxStars} Sternen. Du darfst dich ${STAR_FLASH_LEVEL.maxMistakes}-mal verzählen, dann kommt die Runde nochmal.`,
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
    rule: `Du hast höchstens ${SOKOBAN_MAX_STEPS} Schritte. Auch zurückgenommene Schritte zählen.`,
    Component: SokobanChallenge,
  },
  {
    id: 'caveHats',
    title: 'Die Wichtel aus der dunklen Höhle',
    howTo: `${CAVE_ELVES} Wichtel schlafen in einer stockdunklen Höhle. Während sie schlafen, setzt der Weihnachtsmann jedem eine Mütze auf, entweder schwarz oder weiß. Im Dunkeln kann keiner seine Mütze sehen. Die Wichtel kommen nacheinander ins Helle und stellen sich in eine Reihe. Jeder sieht die Mützen der Wichtel, die schon in der Reihe stehen, aber nie seine eigene. Sprechen ist verboten. Am Ende sollen alle schwarzen Mützen nebeneinander stehen und alle weißen auch. Du entscheidest für jeden Wichtel, wohin er sich stellt. Welche Mütze er trägt, siehst du erst, wenn er steht.`,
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
    rule: `Du darfst das Rad höchstens ${CAESAR_MAX_TURNS}-mal drehen.`,
    Component: CaesarWheelChallenge,
  },
  {
    id: 'takuzu',
    title: 'Sterne und Schneeflocken',
    howTo: 'Fülle das Raster: In jeder Zeile und Spalte gleich viele ★ und ❄, nie drei gleiche nebeneinander, und keine zwei Zeilen oder Spalten sind gleich.',
    rule: 'Du hast 3 Minuten.',
    Component: TakuzuChallenge,
  },
  {
    id: 'circuit',
    title: 'Der Schaltkreis',
    howTo: 'Stelle die Schalter so, dass Stern, Kerze, Baum und Glocke gleichzeitig leuchten. Ob es klappt, siehst du erst, wenn du den Strom einschaltest.',
    rule: `Du darfst den Strom höchstens ${CIRCUIT_LEVEL.maxTries}-mal einschalten.`,
    Component: CircuitChallenge,
  },
  {
    id: 'miniNonogram',
    title: 'Bilderrätsel',
    howTo: 'Die Zahlen sagen, wie viele Felder in einer Zeile oder Spalte zusammenhängend ausgemalt sind. Male das Bild.',
    rule: `Beim ${MINI_NONOGRAM_LEVEL.maxMistakes}. Feld, das nicht zum Bild gehört, ist der Versuch vorbei.`,
    Component: MiniNonogramChallenge,
  },
  {
    id: 'jugs',
    title: 'Glühwein abmessen',
    howTo: 'Du hast einen 3-Liter- und einen 5-Liter-Krug. Fülle, leere und gieße um, bis genau 4 Liter in einem Krug sind.',
    rule: `Du hast höchstens ${JUGS_MAX_STEPS} Schritte.`,
    Component: JugsChallenge,
  },
  {
    id: 'queens',
    title: 'Weihnachtsmützen',
    howTo: 'Setze 9 Mützen: eine pro Zeile, eine pro Spalte, eine pro Farbfeld. Mützen dürfen sich nicht berühren, auch nicht diagonal. Tippen: X · Doppeltipp: Mütze · Streichen: viele X.',
    rule: 'Du hast 3 Minuten.',
    Component: QueensChallenge,
  },
  {
    id: 'bridge',
    title: 'Die Brücke bei Nacht',
    howTo: 'Vier Wichtel müssen über die Brücke. Höchstens zwei gehen zusammen, immer mit der Laterne, im Tempo des Langsameren.',
    rule: `Alle müssen in höchstens ${BRIDGE_LIMIT} Brücken-Minuten drüben sein, und du hast 3 echte Minuten Zeit.`,
    Component: BridgeChallenge,
  },
  {
    id: 'adventure',
    title: 'Heiligabend: Die Nacht des Schlittens',
    howTo:
      'Ein Abenteuer in vier Stationen. Jede Station bringt dir eine Ziffer deines Zahlenschlosses. Du kannst jederzeit aufhören, geschaffte Stationen bleiben geschafft.',
    rule: 'Jede Station hat eigene Vorgaben. Scheitert ein Teil, beginnst du diese Station nach der Wartezeit von vorn.',
    music: 'adventure',
    Component: AdventureChallenge,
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

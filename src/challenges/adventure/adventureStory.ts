/**
 * The story of the door 24 adventure: "Heiligabend: Die Rettung der Weihnacht".
 *
 * Pure content in four acts. `{name}` is replaced at runtime with the player's name from the vault,
 * so the name never appears in the code; `{letter}` with the golden letter of the act.
 * Fips explains every game in the dialogue; the games themselves show no explanation.
 * Choices only change the reply, never the puzzles.
 */

export type GameKind =
  | 'escapeRoom'
  | 'cave'
  | 'signpost'
  | 'bridge'
  | 'nim'
  | 'circuit'
  | 'assemblyLine'
  | 'jugs'
  | 'packing'
  | 'route'
  | 'radio'
  | 'storm';

export interface StoryChoice {
  label: string;
  reply: string;
}

export interface Scene {
  /** Who speaks; omitted for narration. */
  speaker?: string;
  text: string;
  choices?: readonly StoryChoice[];
}

export type ActStep = { type: 'scene'; scene: Scene } | { type: 'game'; game: GameKind; title: string };

export interface Act {
  id: string;
  name: string;
  /** Where on the map the act takes place. */
  place: string;
  steps: readonly ActStep[];
}

const FIPS = 'Fips';
const SANTA = 'Der Weihnachtsmann';
const GRIESGRAM = 'Graf Griesgram';
const KNORZ = 'Kobold Knorz';

function scene(text: string, speaker?: string, choices?: readonly StoryChoice[]): ActStep {
  return { type: 'scene', scene: { text, speaker, choices } };
}

function game(kind: GameKind, title: string): ActStep {
  return { type: 'game', game: kind, title };
}

/** Fips explains the next game: a quick version, or every detail with a tip. */
function fipsExplains(intro: string, quick: string, detailed: string): ActStep {
  return scene(intro, FIPS, [
    { label: 'Alles klar, los!', reply: quick },
    { label: 'Erklär’s mir genau', reply: detailed },
  ]);
}

export const ACTS: readonly Act[] = [
  {
    id: 'befreiung',
    name: 'Die Befreiung',
    place: 'Eisburg',
    steps: [
      scene(
        'Es ist der Abend vor Heiligabend. Draußen fällt dicker Schnee, als es plötzlich an deinem Fenster klopft. Auf dem Fensterbrett steht ein kleiner Wichtel mit roter Nase und zerzauster Mütze.',
      ),
      scene('{name}! Endlich! Ich bin Fips, Lehrling in der Werkstatt des Weihnachtsmanns. Wir haben ein riesiges Problem.', FIPS, [
        {
          label: 'Was ist passiert?',
          reply:
            'Graf Griesgram hat heute Nacht alle Wichtel aus der Werkstatt entführt! Er hält sie in seiner Eisburg gefangen. Ohne die Wichtel gibt es keine Geschenke, und ohne Geschenke kein Weihnachten.',
        },
        {
          label: 'Wer ist denn Graf Griesgram?',
          reply:
            'Der grummeligste Kerl im ganzen Norden. Er wohnt allein in einer Eisburg und mag kein Fest, kein Lachen, kein gar nichts. Heute Nacht hat er alle Wichtel aus der Werkstatt entführt!',
        },
      ]),
      scene('Der Weihnachtsmann sagt, wenn uns einer helfen kann, dann du. Kommst du mit?', FIPS, [
        { label: 'Natürlich komme ich mit!', reply: 'Ich wusste es! Halt dich gut fest, der Schlitten wartet.' },
        { label: 'Warum ausgerechnet ich?', reply: 'Weil du 23 Türen voller Rätsel geschafft hast, {name}. So jemanden gibt es kein zweites Mal. Halt dich fest!' },
      ]),
      scene(
        'Ihr landet im Schatten der Eisburg und schleicht durch ein Seitentor. Doch kaum seid ihr drin, kracht hinter euch ein Gitter herunter. Ihr sitzt in Griesgrams Kerker fest.',
      ),
      fipsExplains(
        'Na toll. Ein Kerker. Aber jeder Kerker hat eine Schwachstelle, {name}. Schau dich um!',
        'Tippe an, was du untersuchen willst. Irgendwo hier steckt der Weg nach draußen.',
        'Tippe die Dinge in der Zelle an, dann siehst du sie dir genauer an. Die Truhe hat ein Schloss mit drei farbigen Rädchen. Mein Tipp: Lies zuerst alles, was du findest, und zähle genau. Wenn du zu oft falsch rätst, hört uns Griesgram.',
      ),
      game('escapeRoom', 'Griesgrams Kerker'),
      scene(
        'Die schwere Tür knarrt auf. Ihr schleicht eine Wendeltreppe hinunter, bis ihr in einer stockdunklen Höhle steht. Von irgendwo kommt leises Schnarchen: Hier schlafen die entführten Wichtel!',
      ),
      fipsExplains(
        'Wir müssen sie hier rausbringen, ohne dass Griesgram etwas merkt. Und am Ausgang wartet seine Wache. Die lässt nur eine ordentliche Reihe durch.',
        'Die Wichtel kommen einer nach dem anderen aus dem Dunkeln. Am Ende müssen alle gleichen Mützen nebeneinander stehen.',
        'Jeder Wichtel trägt eine schwarze oder weiße Mütze, sieht aber seine eigene nicht. Du stellst jeden in die Reihe, und erst dann siehst du seine Farbe. Am Ende müssen alle schwarzen nebeneinander stehen und alle weißen auch. Mein Tipp: Stell jeden Neuen genau dorthin, wo die beiden Farben aneinanderstoßen. Dann kann nichts schiefgehen.',
      ),
      game('cave', 'Die Mützen-Höhle'),
      scene(
        'Die Wache nickt die ordentliche Reihe durch, und einer nach dem anderen tappt in die kalte Nachtluft. Als der letzte Wichtel draußen ist, fällt dein Blick auf die Eiswand neben dem Tor. Dort glänzt ein großer goldener Buchstabe: {letter}.',
      ),
      scene('Den nimmst du lieber mit. Man weiß nie, wofür so etwas gut ist.', FIPS),
    ],
  },
  {
    id: 'heimweg',
    name: 'Der Weg nach Hause',
    place: 'Eisfluss',
    steps: [
      scene(
        'Der Schlitten ist zu klein für alle Wichtel. Also geht es zu Fuß durch den Frostwald. An einer Kreuzung steht ein Wegweiser, aber statt Buchstaben stehen nur seltsame Zeichen darauf.',
      ),
      fipsExplains(
        'Griesgrams Geheimschrift! Jedes Zeichen ist ein Buchstabe. Das Schild nach links zeigt zurück, dorthin, wo wir gerade herkommen.',
        'Trag unten zu jedem Zeichen den passenden Buchstaben ein, bis das rechte Schild einen Sinn ergibt.',
        'Jedes Zeichen steht immer für denselben Buchstaben. Das linke Schild zeigt zur Eisburg, da kommen wir her. Daraus kennst du schon ein paar Zeichen. Die übrigen findest du, wenn du überlegst, welche Wörter auf dem rechten Schild Sinn ergeben. Mein Tipp: Fang mit dem ersten Wort an, wir wollen ja zum Fluss.',
      ),
      game('signpost', 'Griesgrams Geheimschrift'),
      scene(
        'Hinter der alten Eiche liegt der Eisfluss. Hinüber führt nur eine wackelige Hängebrücke. Es ist stockdunkel, und ihr habt eine einzige Laterne.',
      ),
      fipsExplains(
        'Die Brücke trägt höchstens zwei auf einmal, und ohne Laterne traut sich keiner drauf. Die Schnellsten sind Pip und Lotte, ich bin mittel, und Opa Tannzapf ist … gemütlich.',
        'Bring alle hinüber, bevor die Zeit um ist. Zu zweit geht man so langsam wie der Langsamere.',
        'Immer höchstens zwei gehen zusammen, und sie brauchen so lange wie der Langsamere von beiden. Danach muss jemand die Laterne zurückbringen. Mein Tipp: Die beiden Langsamsten sollten zusammen gehen, sonst verliert ihr zu viel Zeit.',
      ),
      game('bridge', 'Die Brücke bei Nacht'),
      scene(
        'Alle sind drüben! Doch am anderen Ufer sitzt jemand auf einem Baumstumpf und versperrt den Weg: ein kleiner, frecher Kobold mit einem Teller voller Plätzchen.',
      ),
      scene('Hier kommt keiner vorbei, der mich nicht beim Plätzchenspiel schlägt! Jeder nimmt 1 bis 4. Wer das letzte nehmen muss, verliert. Du fängst an.', KNORZ, [
        { label: 'Abgemacht!', reply: 'Knorz grinst breit. „Das sagen sie alle.“' },
        { label: 'Fips, hilf mir!', reply: 'Fips flüstert: „Lass ihm am Ende genau ein Plätzchen übrig. Rechne von hinten, {name}!“' },
      ]),
      game('nim', 'Das Plätzchen-Duell'),
      scene(
        'Knorz starrt auf das letzte Plätzchen und seufzt. „Na gut, na gut, ihr dürft durch.“ Dann wirft er dir etwas Glänzendes zu. „Das hab ich am Fluss gefunden. Kann eh nichts damit anfangen.“ Es ist ein goldener Buchstabe: {letter}.',
      ),
    ],
  },
  {
    id: 'werkstatt',
    name: 'Die Werkstatt',
    place: 'Werkstatt',
    steps: [
      scene(
        'Endlich seid ihr in der Werkstatt. Der Weihnachtsmann umarmt jeden Wichtel einzeln. Doch dann geht das Licht aus: Griesgram hat auch noch den Schaltkasten verstellt.',
      ),
      fipsExplains(
        'Ohne Strom keine Maschinen, ohne Maschinen keine Geschenke! Und uns läuft die Zeit davon.',
        'Stell die Schalter so, dass alle Lampen leuchten. Du darfst nur dreimal den Strom einschalten.',
        'Neben jeder Lampe steht, bei welchen Schaltern sie leuchtet. UND heißt: beides muss stimmen. ODER heißt: eins reicht. NICHT heißt: der Schalter muss aus sein. Mein Tipp: Fang bei der Lampe mit den wenigsten Möglichkeiten an.',
      ),
      game('circuit', 'Der Schaltkasten'),
      scene(
        'Die Lichter gehen an, die Maschinen brummen los. Aber die Wichtel sind noch ganz verschlafen, und am Fließband stapelt sich das Spielzeug.',
      ),
      fipsExplains(
        'Hilf uns beim Sortieren, {name}! Jedes Spielzeug muss in die richtige Kiste.',
        'Tippe die passende Kiste an, bevor das Spielzeug vom Band fällt. Es wird immer schneller.',
        'Oben steht der Bauplan: welches Spielzeug in welche Kiste kommt. Tippe die richtige Kiste an, solange das Spielzeug noch auf dem Band ist. Mein Tipp: Merk dir den Plan, solange das Band noch langsam läuft.',
      ),
      game('assemblyLine', 'Das Wichtel-Fließband'),
      scene('Geschafft! Jetzt brauchen die Rentierfahrer noch etwas Warmes. Genau sechs Liter Glühwein, nicht mehr und nicht weniger.', SANTA),
      fipsExplains(
        'Wir haben nur einen Krug mit vier Litern und einen mit neun Litern. Und keine Striche dran!',
        'Füllen, umgießen, ausleeren, bis genau sechs Liter in einem Krug sind.',
        'Du kannst einen Krug am Kessel füllen, ihn ausleeren oder von einem Krug in den anderen gießen, bis der eine leer oder der andere voll ist. Mein Tipp: Mit dem großen Krug anfangen und mit dem kleinen abschöpfen.',
      ),
      game('jugs', 'Glühwein abmessen'),
      scene(
        'Als der letzte Becher ausgeschenkt ist, glänzt am Boden des leeren Kessels etwas Goldenes. Wieder ein Buchstabe: {letter}.',
      ),
      scene('Sieh an. Du hast wirklich die Gabe, die richtigen Dinge zu finden, {name}.', SANTA),
    ],
  },
  {
    id: 'reise',
    name: 'Die letzte Reise',
    place: 'Himmel',
    steps: [
      scene('Die Geschenke sind fertig! Jetzt muss alles in den Schlitten. Aber der Laderaum ist knapp bemessen.', SANTA),
      fipsExplains(
        'Es muss wirklich alles hinein, ohne Lücke. Sonst fällt unterwegs etwas heraus!',
        'Wähle ein Geschenk, dreh es, wenn nötig, und tippe das Feld an, wo sein Punkt hin soll.',
        'Tippe ein Geschenk an, bring es mit „Drehen“ in die richtige Lage und tippe dann das Feld an, wo sein markierter Punkt hin soll. Ein Geschenk im Laderaum nimmst du wieder heraus, indem du es antippst, und „Zurücknehmen“ holt das letzte zurück. Mein Tipp: Erst die sperrigen Pakete in die Ecken, die kleinen zum Schluss.',
      ),
      game('packing', 'Geschenke verladen'),
      scene('Und jetzt der schnellste Weg! In dieser Nacht zählt jede Minute.', SANTA),
      fipsExplains(
        'Auf der Karte steht an jeder Strecke, wie viele Minuten der Flug dauert.',
        'Tippe die Orte nacheinander an, vom Nordpol bis zu deinem Zuhause. Dann los!',
        'Du tippst die Orte in der Reihenfolge an, in der ihr fliegen sollt. Unten siehst du, wie lange die ganze Strecke dauert. Mein Tipp: Der nächste Ort ist nicht immer der schnellste Weg. Rechne lieber zwei Wege durch.',
      ),
      game('route', 'Die schnellste Route'),
      scene(
        'Der Schlitten hebt ab. Hoch über den Wolken knistert plötzlich das Funkgerät. Eine Nachricht kommt herein, aber sie ist verschlüsselt.',
      ),
      fipsExplains(
        'Das ist Griesgrams Funkgerät! Alle Geräte am Nordpol haben dasselbe Schlüsselwort: STERN.',
        'Unter jedem Buchstaben steht der Schlüsselbuchstabe. Schieb jeden zurück und lies, was da steht.',
        'Jeder Buchstabe wurde um den Wert des Schlüsselbuchstabens darunter nach vorne geschoben, A zählt 0, B zählt 1 und so weiter. Du schiebst ihn um genauso viele Stellen zurück. Die Zahlenreihe hilft dir dabei. Mein Tipp: Mach es Buchstabe für Buchstabe, nicht im Kopf.',
      ),
      game('radio', 'Der Funkspruch'),
      scene('Der Weihnachtsmann liest die Nachricht zweimal. Dann lächelt er leise und greift selbst zum Funkgerät.'),
      scene(
        'Griesgram, alter Brummbär. Hättest du doch einfach gefragt! Du bist herzlich eingeladen. Heute Nacht feierst du mit uns.',
        SANTA,
      ),
      scene('Am anderen Ende ist es lange still. Dann ein Schniefen. „Wirklich? Ich … ich komme.“', GRIESGRAM),
      scene(
        'Doch vor euch türmt sich ein Schneesturm auf, schwarz und voller Blitze. Der Weihnachtsmann drückt dir die Zügel in die Hand. „Du lenkst, {name}. Ich vertraue dir.“',
      ),
      fipsExplains(
        'Zwischen den Gewitterwolken gibt es immer eine Lücke. Da müssen wir durch!',
        'Lenke den Schlitten mit dem Finger nach links und rechts durch die Lücken.',
        'Der Schlitten fliegt von allein geradeaus. Du ziehst ihn mit dem Finger nach links oder rechts. Berührt er eine Wolke, versuchen wir es noch einmal. Mein Tipp: Schau schon auf die nächste Lücke, während du durch die jetzige fliegst. Du hast echt die Gabe für so etwas, {name}.',
      ),
      game('storm', 'Durch den Sturm'),
      scene(
        'Hinter dem Sturm wird der Himmel klar, und die Sterne funkeln. Neben dem Schlitten taucht ein zweiter auf, gezogen von einem alten Eisbären. Darauf sitzt Graf Griesgram, mit einer schiefen Weihnachtsmütze.',
      ),
      scene(
        'Danke, dass ich dabei sein darf. Das hier lag in meiner Burg. Ich glaube, es gehört zu dir.',
        GRIESGRAM,
      ),
      scene('Er legt dir einen goldenen Buchstaben in die Hand: {letter}.'),
    ],
  },
];

/** After the last act: the ending in three blocks, with the closing music. */
export const EPILOGUE: readonly Scene[] = [
  {
    speaker: SANTA,
    text: '{name} … Dank dir konnten wir dieses Jahr Weihnachten retten. Alle haben ihre Geschenke bekommen und sind glücklich … nur noch ein besonderes Geschenk muss ich überbringen …',
  },
  {
    speaker: SANTA,
    text: 'Dieses Geschenk ist für dich, {name}. Weißt du noch, was ich dir in der Werkstatt gesagt habe? Du hast die Gabe, die richtigen Dinge zu finden. Heute Nacht hast du sie vier Mal bewiesen.',
  },
  {
    speaker: SANTA,
    text: 'Genau diese Gabe ist der Schlüssel zu deinem Geschenk. Suchen musst du nicht mehr weit: Es wartet schon bei dir zu Hause. Fröhliche Weihnachten, {name}!',
  },
];

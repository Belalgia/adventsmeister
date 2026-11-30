/**
 * The story of the door 24 adventure: "Heiligabend: Die Nacht des Schlittens".
 *
 * Pure content. `{name}` is replaced at runtime with the player's name from the vault,
 * so the name never appears in the code. Choices only change the reply, never the puzzles.
 */

export type GameKind = 'caesar' | 'jugs' | 'cave' | 'bridge' | 'circuit' | 'lightsOut' | 'simon' | 'hanoi' | 'nim';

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

export type StationStep =
  | { type: 'scene'; scene: Scene }
  | { type: 'game'; game: GameKind; title: string; howTo: string };

export interface Station {
  id: string;
  name: string;
  steps: readonly StationStep[];
}

const FIPS = 'Fips';

function scene(text: string, speaker?: string, choices?: readonly StoryChoice[]): StationStep {
  return { type: 'scene', scene: { text, speaker, choices } };
}

function game(kind: GameKind, title: string, howTo: string): StationStep {
  return { type: 'game', game: kind, title, howTo };
}

export const STATIONS: readonly Station[] = [
  {
    id: 'werkstatt',
    name: 'Werkstatt',
    steps: [
      scene(
        'Es ist der Abend vor Heiligabend. Am Nordpol ist es still, viel zu still. Plötzlich klopft es an deinem Fenster. Draußen steht ein kleiner Wichtel mit roter Nase und zerzauster Mütze.',
      ),
      scene('{name}! Endlich! Ich bin Fips, Lehrling in der Werkstatt des Weihnachtsmanns. Wir haben ein riesiges Problem, und alle sagen, nur du kannst uns helfen.', FIPS, [
        {
          label: 'Was ist passiert?',
          reply:
            'Der Strom ist ausgefallen, der Schlitten steht still, und ich habe aus Versehen den Wunschzettel vom Weihnachtsmann zerrissen. Jetzt ist alles durcheinander!',
        },
        {
          label: 'Ich bin dabei!',
          reply:
            'Ich wusste es! Der Strom ist ausgefallen, der Schlitten steht still, und ich habe aus Versehen den Wunschzettel zerrissen. Komm schnell!',
        },
      ]),
      scene(
        'Das ist die Notiz der Punschwichtel. Ohne Punsch arbeitet hier niemand! Aber beim Zerreißen sind die Buchstaben ein paar Schritte zu weit gerutscht.',
        FIPS,
      ),
      game('caesar', 'Die verrutschte Notiz', 'Drehe das Rad, bis die Notiz lesbar wird.'),
      scene(
        'Sechs Liter Punsch! Aber wir haben nur einen 4-Liter-Krug und einen 9-Liter-Krug. {name}, du kannst doch so gut abmessen, oder?',
        FIPS,
      ),
      game('jugs', 'Punsch für die Wichtel', 'Fülle, leere und gieße um, bis genau 6 Liter in einem Krug sind.'),
      scene(
        'Der Duft von Punsch zieht durch die Werkstatt. Die Wichtel strecken sich, und die Hämmer klopfen wieder. Fips strahlt: „Du bist großartig, {name}! Schau mal, unter dem Krug lag etwas Goldenes.“ Auf einem kleinen Anhänger glänzt eine Ziffer.',
      ),
    ],
  },
  {
    id: 'eisfluss',
    name: 'Eisfluss',
    steps: [
      scene(
        'Fips zieht dich hinaus in die Nacht. Der Weg zum Rentierstall führt über den Eisfluss. Am Ufer liegt eine dunkle Höhle, in der die Brückenwichtel schlafen.',
        undefined,
        [
          {
            label: 'Wir wecken sie ganz leise.',
            reply:
              'Ihr flüstert in die Höhle hinein. Nach und nach tappen die Wichtel verschlafen ins Mondlicht. Im Dunkeln hat ihnen jemand Mützen aufgesetzt, schwarz oder weiß.',
          },
          {
            label: 'Wir rufen ganz laut!',
            reply:
              'Fips ruft so laut, dass Schnee vom Höhlendach rieselt. Die Wichtel stolpern verschlafen heraus. Im Dunkeln hat ihnen jemand Mützen aufgesetzt, schwarz oder weiß.',
          },
        ],
      ),
      scene(
        'Die Brückenwächter lassen nur eine ordentliche Reihe durch: alle schwarzen Mützen zusammen und alle weißen auch. Keiner sieht seine eigene Mütze, und reden ist verboten. Wichtelregel!',
        FIPS,
      ),
      game(
        'cave',
        'Die Wichtel aus der Höhle',
        'Ein Wichtel nach dem anderen kommt aus der Höhle. Du entscheidest, wohin er sich stellt. Seine Mütze siehst du erst, wenn er steht.',
      ),
      scene(
        'Die Brückenwächter nicken zufrieden. Fünf Wichtel kommen mit zum Stall. Die Eisbrücke trägt höchstens zwei auf einmal, und ohne Laterne sieht man nichts. Wir haben nur eine Laterne. Denk gut nach, {name}.',
        FIPS,
      ),
      game(
        'bridge',
        'Die Eisbrücke',
        'Höchstens zwei gehen zusammen, immer mit der Laterne, im Tempo des Langsameren. Alle müssen in höchstens 29 Brücken-Minuten drüben sein.',
      ),
      scene(
        'Alle sind sicher drüben. Am anderen Ufer steckt ein goldener Anhänger im Schnee. Fips hebt ihn auf und legt ihn dir in die Hand: die zweite Ziffer.',
      ),
    ],
  },
  {
    id: 'rentierstall',
    name: 'Rentierstall',
    steps: [
      scene(
        'Im Rentierstall ist es stockdunkel. Irgendwo schnarcht ganz leise ein Rentier. Fips tastet sich an der Wand entlang: „Hier ist der Schaltkasten! Aber die Schalter sind beschriftet wie ein Rätsel.“',
        undefined,
        [
          { label: 'Lass mich mal ran.', reply: 'Fips hält dir die Laterne hin. „Vorsicht, {name}: Der Strom reicht nur für drei Versuche.“' },
          {
            label: 'Hast du keine Taschenlampe?',
            reply: '„Doch, aber die Batterie ist leer“, sagt Fips kleinlaut. „Der Strom reicht nur für drei Versuche, {name}.“',
          },
        ],
      ),
      game(
        'circuit',
        'Der Schaltkasten',
        'Stelle die Schalter so, dass alle vier Lampen leuchten. Ob es klappt, siehst du erst, wenn du den Strom einschaltest.',
      ),
      scene(
        'Ein Brummen geht durch den Stall. Über den Boxen hängt die große Lichterkette, aber die Kugeln leuchten wild durcheinander. Die Rentiere schlafen erst tief und fest, wenn alle Kugeln aus sind. Nur ausgeschlafen fliegen sie.',
        FIPS,
      ),
      game('lightsOut', 'Die Lichterkette', 'Ein Tipp schaltet eine Kugel und ihre direkten Nachbarn um. Schalte alle Kugeln aus.'),
      scene(
        'Psst, jetzt schlafen sie. Und jetzt wecken wir sie mit dem Glockenspiel. Rentiere sind wählerisch, {name}: Jeder Ton muss sitzen.',
        FIPS,
      ),
      game('simon', 'Das Glockenspiel', 'Die Glocken klingen in einer Reihenfolge. Tippe sie genauso nach. Jede Runde kommt ein Ton dazu.'),
      scene(
        'Das älteste Rentier, Komet, öffnet als Erstes die Augen und schnaubt zufrieden. An seinem Halfter baumelt ein goldener Anhänger: die dritte Ziffer.',
      ),
    ],
  },
  {
    id: 'abflug',
    name: 'Abflug',
    steps: [
      scene(
        'Die Rentiere stehen bereit, der Schlitten glänzt im Mondlicht. Aber auf der Rampe liegt noch der Geschenkestapel, und der muss Stück für Stück in den Schlitten.',
        undefined,
        [
          {
            label: 'Packen wir es an!',
            reply: 'Fips krempelt die Ärmel hoch: „Immer nur ein Geschenk auf einmal, und nie ein großes auf ein kleines. Sonst zerdrückt es die Schleifen!“',
          },
          {
            label: 'Wie viele sind das denn?',
            reply: '„Fünf große Pakete“, seufzt Fips. „Immer nur eins auf einmal, und nie ein großes auf ein kleines.“',
          },
        ],
      ),
      game('hanoi', 'Der Geschenkestapel', 'Bringe den Stapel nach rechts. Immer nur ein Geschenk bewegen, nie ein großes auf ein kleines.'),
      scene(
        'Der Schlitten ist voll. Doch da sitzt plötzlich Kobold Knorz auf der Kufe und grinst frech. Er hält einen Teller mit 23 Plätzchen. „Das letzte Geschenk gebe ich nur her, wenn du mich beim Plätzchenspiel schlägst! Jeder nimmt 1 bis 4. Wer das letzte nehmen muss, verliert. Du fängst an, {name}.“',
      ),
      game('nim', 'Das Plätzchen-Duell', 'Nehmt abwechselnd 1 bis 4 Plätzchen. Wer das letzte nehmen muss, verliert.'),
      scene(
        'Knorz verschluckt sich fast an seinem Plätzchen. „Na gut, na gut!“ Er rückt das letzte Geschenk heraus. Daran hängt der vierte goldene Anhänger.',
      ),
    ],
  },
];

/** Shown after the last station, before the code is revealed in full. */
export const EPILOGUE: readonly Scene[] = [
  {
    text: 'Die Glocken läuten, der Schnee wirbelt auf, und der Schlitten hebt ab. Ganz vorne sitzt der Weihnachtsmann und winkt dir zu.',
  },
  {
    speaker: 'Der Weihnachtsmann',
    text: '{name}, ohne dich wäre Weihnachten heute ausgefallen! Das letzte Geschenk auf meiner Liste ist übrigens für dich.',
  },
  {
    speaker: FIPS,
    text: 'Die vier goldenen Anhänger gehören zusammen. Sie sind der Schlüssel zu deinem Geschenk, und das wartet ganz in deiner Nähe. Frohe Weihnachten, {name}!',
  },
];

/**
 * The celebration on the calendar once door 24 is solved: everyone from the adventure gathers on the
 * calendar, waves and has something to say. Placement and activities are drawn anew every time the
 * calendar is shown; Santa always stands in the middle of the snow.
 *
 * This module holds the data and the rules; FinaleCast.tsx draws them.
 */

/** The last door: once its challenge is solved, the celebration takes over the calendar. */
export const FINAL_DOOR = 24;

export type CastId = 'santa' | 'fips' | 'pip' | 'lotte' | 'opa' | 'knorz' | 'graf';

export type Activity = 'wave' | 'jump' | 'sway' | 'sleep' | 'cookie';

export interface FigureLook {
  body: string;
  belt: string;
  hat: string;
  nose: string;
  headwear: 'pointy' | 'top';
  beard?: boolean;
  /** Pointed green kobold ears. */
  ears?: boolean;
}

export interface CastMember {
  id: CastId;
  name: string;
  /** Width relative to the width of one door. */
  size: number;
  look: FigureLook;
  /** Said on its own once per visit while waving, one drawn per visit; `{name}` is the recipient. */
  greetings: readonly string[];
  /** Santa only: his last word of the greeting round when somebody else spoke after him. */
  closings?: readonly string[];
  /** The pool of sayings; every visit draws a few of them for the taps. */
  lines: readonly string[];
}

export const CAST: readonly CastMember[] = [
  {
    id: 'santa',
    name: 'Der Weihnachtsmann',
    size: 0.88,
    look: { body: '#A8262B', belt: '#1B1B1B', hat: '#A8262B', nose: '#E07A5F', headwear: 'pointy', beard: true },
    greetings: [
      'Ho ho ho! Frohe Weihnachten, {name}!',
      'Da ist ja unsere Heldin! Frohe Weihnachten, {name}!',
      'Ho ho ho, {name}! Schön, dass du da bist!',
    ],
    closings: [
      'Ho ho ho! Was für ein Fest, {name}!',
      'So ein schönes Weihnachten hatten wir lange nicht. Danke, {name}!',
      'Feiert schön, ihr alle! Und du ganz besonders, {name}.',
    ],
    lines: [
      'Danke, dass du Weihnachten gerettet hast.',
      'Hast du dein Geschenk schon gefunden?',
      'Die Rentiere wollen dir auch noch Danke sagen.',
      'Ohne dich wären die Geschenke nie angekommen.',
      'Ich mache jetzt erst mal ein langes Nickerchen. Bis Ostern ungefähr.',
      'Durch den Sturm hast du uns sicher gelenkt. Respekt!',
      'Weißt du noch, wie dunkel es in der Werkstatt war?',
      'Ho ho ho! Nicht kitzeln!',
    ],
  },
  {
    id: 'fips',
    name: 'Fips',
    size: 0.58,
    look: { body: '#A8262B', belt: '#E2B04A', hat: '#1E5A43', nose: '#E07A5F', headwear: 'pointy' },
    greetings: ['Wir haben es geschafft, {name}!', 'Da bist du ja, {name}! Wir feiern schon!', 'Hurra, {name} ist da!'],
    lines: [
      'Ohne dich säßen wir noch in der Eisburg.',
      'Du hast echt die Gabe für so etwas.',
      'Der Kerker war knapp. Gut, dass du die Kerzen gezählt hast.',
      'Ich hab gleich gewusst, dass du die Richtige bist!',
      'Nächstes Jahr holen wir dich wieder, versprochen.',
      'Das Glühwein-Rätsel hätte ich nie gelöst.',
    ],
  },
  {
    id: 'pip',
    name: 'Pip',
    size: 0.52,
    look: { body: '#1E5A43', belt: '#E2B04A', hat: '#A8262B', nose: '#E8A08A', headwear: 'pointy' },
    greetings: ['Hallo! Hier drüben!', 'Juhu, Weihnachten ist gerettet!', 'Huhu! Siehst du mich?'],
    lines: [
      'Ich war am schnellsten auf der Brücke!',
      'Nächstes Jahr wieder?',
      'Ich hab die meisten Plätzchen gegessen. Psst!',
      'Fang mich doch!',
      'Am Fließband war ich der Schnellste. Fast.',
    ],
  },
  {
    id: 'lotte',
    name: 'Lotte',
    size: 0.52,
    look: { body: '#2B3F6B', belt: '#E2B04A', hat: '#E2B04A', nose: '#E8A08A', headwear: 'pointy' },
    greetings: ['Hallo! Hier bin ich!', 'Frohe Weihnachten!', 'Huhu! Frohes Fest!'],
    lines: [
      'Auf der Brücke war ich fast so schnell wie Pip!',
      'Weißt du noch, die Mützen-Höhle? Ganz schön dunkel da unten.',
      'Die Pakete im Schlitten hab ich gestapelt. Na gut, du hast geholfen.',
      'Die Laterne trage ich nie wieder!',
      'Schön, dass du da bist!',
    ],
  },
  {
    id: 'opa',
    name: 'Opa Tannzapf',
    size: 0.58,
    look: { body: '#7A4A2A', belt: '#3A1E12', hat: '#1E5A43', nose: '#E8A08A', headwear: 'pointy', beard: true },
    greetings: ['Frohe Weihnachten, mein Kind!', 'Hallo! Ich winke, so gut es geht.', 'Na, da bist du ja!'],
    lines: [
      'Ich bin auch schon da. Gemütlich, aber da.',
      'Auf der Brücke war ich der Langsamste. Danke fürs Warten!',
      'In meinem Alter ist so eine Rettung ganz schön anstrengend.',
      'Zu meiner Zeit gab es noch keine Funkgeräte.',
      'Erst ein Nickerchen, dann tanze ich auch.',
    ],
  },
  {
    id: 'knorz',
    name: 'Kobold Knorz',
    size: 0.48,
    look: { body: '#4F7A3A', belt: '#7A4A2A', hat: '#4F7A3A', nose: '#6E8F4A', headwear: 'pointy', ears: true },
    greetings: ['Na gut, ich winke auch mal.', 'Frohe Weihnachten. Hmpf.', 'Hallo. Plätzchen gibt es trotzdem nicht.'],
    lines: [
      'Na gut. Du warst besser beim Plätzchenspiel.',
      'Diesmal.',
      'Revanche? Nächstes Jahr. Mit mehr Plätzchen.',
      'Den goldenen Buchstaben hättest du auch ohne mich gefunden. Vielleicht.',
      'Willst du ein Plätzchen? Nur eins!',
    ],
  },
  {
    id: 'graf',
    name: 'Graf Griesgram',
    size: 0.6,
    look: { body: '#2A2F3A', belt: '#A8262B', hat: '#1B1B1B', nose: '#C98A7A', headwear: 'top' },
    greetings: ['Frohe Weihnachten. Ich meine es ernst!', 'Guten Abend. Wie schön, dich zu sehen.', 'Ich winke. Sieht das richtig aus?'],
    lines: [
      'Danke für die Einladung.',
      'Das schönste Fest seit Jahren. Nicht weitersagen.',
      'Meine Geheimschrift hast du ja ganz schön schnell geknackt.',
      'Die Wichtel und ich sind jetzt Freunde. Glaube ich.',
      'Lachen ist gar nicht so schlimm, wie ich dachte.',
      'Mein Eisbär lässt grüßen.',
    ],
  },
];

/** Figures that always wave and greet the recipient by name. Anybody else who happens to wave greets too. */
export const GREETERS: readonly CastId[] = ['fips', 'santa'];

const ACTIVITIES: readonly Activity[] = ['wave', 'jump', 'sway', 'sleep', 'cookie'];

/** Where a figure can stand: x of its centre and y of its feet, in pixels of the calendar. */
export interface Spot {
  x: number;
  feetY: number;
}

export interface Stage {
  /** On top of the door frames; the top row is left free so nobody covers the heading. */
  doorSpots: readonly Spot[];
  /** In the snow in front of the calendar, left and right of Santa. */
  snowSpots: readonly Spot[];
  /** In the middle of the snow: always Santa's. */
  santaSpot: Spot;
}

export interface Placement {
  id: CastId;
  spot: Spot;
  activity: Activity;
}

/** At least this many figures besides Santa stand in the snow. */
const MIN_IN_SNOW = 2;
/** Chance that any other figure also prefers the snow while there is room. */
const SNOW_CHANCE = 0.25;

function takeRandom<T>(pool: T[], random: () => number): T | undefined {
  if (pool.length === 0) {
    return undefined;
  }
  const index = Math.floor(random() * pool.length);
  return pool.splice(index, 1)[0];
}

/** Draws a place and an activity for every figure. `random` returns numbers in [0, 1). */
export function arrangeCast(stage: Stage, random: () => number = Math.random): Placement[] {
  const freeDoors = [...stage.doorSpots];
  const freeSnow = [...stage.snowSpots];

  const others = CAST.filter((member) => member.id !== 'santa').map((member) => member.id);
  const snowFirst: CastId[] = [];
  for (let count = 0; count < MIN_IN_SNOW; count += 1) {
    const id = takeRandom(others, random);
    if (id) {
      snowFirst.push(id);
    }
  }

  const spotFor = (id: CastId): Spot => {
    if (id === 'santa') {
      return stage.santaSpot;
    }
    const wantsSnow = snowFirst.includes(id) || random() < SNOW_CHANCE;
    const spot = (wantsSnow ? takeRandom(freeSnow, random) : undefined) ?? takeRandom(freeDoors, random) ?? takeRandom(freeSnow, random);
    return spot ?? stage.santaSpot;
  };

  return CAST.map((member) => {
    const spot = spotFor(member.id);
    const activity = GREETERS.includes(member.id) ? 'wave' : (ACTIVITIES[Math.floor(random() * ACTIVITIES.length)] ?? 'wave');
    return { id: member.id, spot, activity };
  });
}

/** Every 10th tap on Santa (10, 20, 30, …) he says where the gift is. */
export const GIFT_TAP_INTERVAL = 10;

export function isGiftTap(taps: number): boolean {
  return taps > 0 && taps % GIFT_TAP_INTERVAL === 0;
}

/** How many sayings of the pool each figure gets per visit. */
export const LINES_PER_VISIT = 3;

/** What one figure has to say during one visit of the calendar. */
export interface Script {
  greeting: string;
  closing?: string;
  lines: readonly string[];
}

/** Draws `count` different entries of `pool`, in random order. */
function drawFrom(pool: readonly string[], count: number, random: () => number): string[] {
  const remaining = [...pool];
  const drawn: string[] = [];
  while (drawn.length < count && remaining.length > 0) {
    const entry = takeRandom(remaining, random);
    if (entry !== undefined) {
      drawn.push(entry);
    }
  }
  return drawn;
}

/** Draws a greeting (for the greeters) and a few sayings for every figure. */
export function chooseScripts(random: () => number = Math.random): Record<CastId, Script> {
  const scripts = {} as Record<CastId, Script>;
  CAST.forEach((member) => {
    const [greeting = ''] = drawFrom(member.greetings, 1, random);
    const [closing] = member.closings ? drawFrom(member.closings, 1, random) : [];
    scripts[member.id] = { greeting, closing, lines: drawFrom(member.lines, LINES_PER_VISIT, random) };
  });
  return scripts;
}

/** The gift sentence; the location comes from the vault and never appears in the code. */
export function giftSentence(giftLocation: string | undefined): string {
  const location = giftLocation?.trim();
  return location ? `Dein Geschenk liegt ${location}.` : 'Dein Geschenk wartet bei dir zu Hause.';
}

export interface Utterance {
  id: CastId;
  text: string;
}

/**
 * The greeting round when the calendar opens: everybody who waves says their greeting once, one after
 * the other, in random order. Santa's bubble always stays last: if somebody spoke after his greeting,
 * he adds one more sentence.
 */
export function greetingRound(
  placements: readonly Placement[],
  scripts: Record<CastId, Script>,
  random: () => number = Math.random,
): Utterance[] {
  const wavers = placements.filter((placement) => placement.activity === 'wave').map((placement) => placement.id);
  const order: CastId[] = [];
  while (wavers.length > 0) {
    const id = takeRandom(wavers, random);
    if (id) {
      order.push(id);
    }
  }
  const round: Utterance[] = order.map((id) => ({ id, text: scripts[id].greeting }));
  if (round.at(-1)?.id !== 'santa') {
    round.push({ id: 'santa', text: scripts.santa.closing ?? scripts.santa.greeting });
  }
  return round;
}

/** What a figure says on its `taps`-th tap (counting from 1). */
export function lineForTap(id: CastId, script: Script, taps: number, giftLocation: string | undefined): string {
  if (id === 'santa' && isGiftTap(taps)) {
    return giftSentence(giftLocation);
  }
  const index = (taps - 1) % script.lines.length;
  return script.lines[index] ?? '';
}

export function fillName(text: string, recipientName: string): string {
  return text.replaceAll('{name}', recipientName);
}

/**
 * A small deterministic random generator (Park and Miller). The calendar draws one seed per visit,
 * so the arrangement stays the same while the screen is resized and changes on the next visit.
 */
export function seededRandom(seed: number): () => number {
  const modulus = 2147483647;
  let state = Math.abs(Math.floor(seed)) % modulus || 1;
  return () => {
    state = (state * 16807) % modulus;
    return (state - 1) / (modulus - 1);
  };
}

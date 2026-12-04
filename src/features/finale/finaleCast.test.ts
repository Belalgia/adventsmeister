import { calendarTrack } from '../../services/sound/musicService.ts';
import {
  arrangeCast,
  CAST,
  chooseScripts,
  GIFT_QUESTION,
  giftSentence,
  greetingRound,
  GREETERS,
  isGiftTap,
  lineForTap,
  LINES_PER_VISIT,
  seededRandom,
  type Stage,
} from './finaleCast.ts';

const SANTA_LINES = CAST.find((member) => member.id === 'santa')?.lines ?? [];

const STAGE: Stage = {
  snowSpots: [33, 80, 127, 263, 310, 357].map((x) => ({ x, feetY: 830 })),
  santaSpot: { x: 195, feetY: 830 },
};


describe('arrangeCast', () => {
  it('always puts Santa in the middle of the snow', () => {
    for (let seed = 1; seed <= 50; seed += 1) {
      const santa = arrangeCast(STAGE, seededRandom(seed)).find((placement) => placement.id === 'santa');
      expect(santa?.spot).toEqual(STAGE.santaSpot);
    }
  });

  it('puts everybody together in the snow, each on a place of their own', () => {
    for (let seed = 1; seed <= 50; seed += 1) {
      const placements = arrangeCast(STAGE, seededRandom(seed));
      expect(placements).toHaveLength(CAST.length);
      expect(new Set(placements.map((placement) => placement.spot)).size).toBe(CAST.length);
      placements
        .filter((placement) => placement.id !== 'santa')
        .forEach((placement) => expect(STAGE.snowSpots).toContain(placement.spot));
    }
  });

  it('lets the greeters wave and changes the picture with the seed', () => {
    const first = arrangeCast(STAGE, seededRandom(3));
    GREETERS.forEach((id) => expect(first.find((placement) => placement.id === id)?.activity).toBe('wave'));
    const pictures = new Set(
      Array.from({ length: 10 }, (_, seed) => JSON.stringify(arrangeCast(STAGE, seededRandom(seed + 1)))),
    );
    expect(pictures.size).toBeGreaterThan(1);
  });

  it('is repeatable for the same seed', () => {
    expect(arrangeCast(STAGE, seededRandom(42))).toEqual(arrangeCast(STAGE, seededRandom(42)));
  });
});

describe('sayings', () => {
  it('draws a few different sayings per figure and a greeting for the greeters', () => {
    const scripts = chooseScripts(seededRandom(5));
    CAST.forEach((member) => {
      const script = scripts[member.id];
      expect(script.lines).toHaveLength(LINES_PER_VISIT);
      expect(new Set(script.lines).size).toBe(LINES_PER_VISIT);
      script.lines.forEach((line) => expect(member.lines).toContain(line));
    });
    expect(scripts.santa.closing).toBeDefined();
  });

  it('lets Santa and Fips greet the recipient by name, whatever is drawn', () => {
    for (let seed = 1; seed <= 30; seed += 1) {
      const scripts = chooseScripts(seededRandom(seed));
      GREETERS.forEach((id) => expect(scripts[id].greeting).toContain('{name}'));
      expect(scripts.santa.closing).toContain('{name}');
    }
  });
});

describe('greetingRound', () => {
  it('lets everybody who waves greet once and always ends with Santa', () => {
    for (let seed = 1; seed <= 50; seed += 1) {
      const placements = arrangeCast(STAGE, seededRandom(seed));
      const scripts = chooseScripts(seededRandom(seed + 1));
      const round = greetingRound(placements, scripts, seededRandom(seed + 2));
      const wavers = placements.filter((placement) => placement.activity === 'wave').map((placement) => placement.id);

      const others = round.filter((utterance) => utterance.id !== 'santa').map((utterance) => utterance.id);
      const santa = round.filter((utterance) => utterance.id === 'santa');

      expect(round.at(-1)?.id).toBe('santa');
      expect(others.sort()).toEqual(wavers.filter((id) => id !== 'santa').sort());
      const santaGreetsLast = round.findIndex((utterance) => utterance.id === 'santa') === round.length - 1;
      if (!santaGreetsLast) {
        expect(santa.map((utterance) => utterance.text)).toEqual([scripts.santa.greeting, scripts.santa.closing]);
      } else {
        expect(santa.map((utterance) => utterance.text)).toEqual([scripts.santa.greeting]);
      }
    }
  });

  it('draws other sayings on other visits', () => {
    const visits = new Set(Array.from({ length: 10 }, (_, seed) => JSON.stringify(chooseScripts(seededRandom(seed + 1)))));
    expect(visits.size).toBeGreaterThan(1);
  });

  it('has a bigger pool than one visit uses for everybody', () => {
    CAST.forEach((member) => expect(member.lines.length).toBeGreaterThan(LINES_PER_VISIT));
  });
});

describe('Santa and the gift', () => {
  const script = { greeting: 'Hallo.', lines: ['Eins.', 'Zwei.', 'Drei.'] };

  it('always asks whether the gift was found right before telling where it is', () => {
    expect(lineForTap('santa', script, 9, 'im Keller')).toBe(GIFT_QUESTION);
    expect(lineForTap('santa', script, 19, 'im Keller')).toBe(GIFT_QUESTION);
    expect(lineForTap('santa', script, 8, 'im Keller')).not.toBe(GIFT_QUESTION);
    expect(SANTA_LINES).not.toContain(GIFT_QUESTION);
  });

  it('mentions the gift on every 10th tap', () => {
    const giftTaps = Array.from({ length: 45 }, (_, index) => index + 1).filter(isGiftTap);
    expect(giftTaps).toEqual([10, 20, 30, 40]);
  });

  it('completes the gift sentence with the location from the vault', () => {
    expect(lineForTap('santa', script, 10, 'im Keller')).toBe('Dein Geschenk liegt im Keller.');
    expect(lineForTap('santa', script, 11, 'im Keller')).toBe('Zwei.');
    expect(lineForTap('santa', script, 20, undefined)).toBe('Dein Geschenk wartet bei dir zu Hause.');
    expect(giftSentence('   ')).toBe('Dein Geschenk wartet bei dir zu Hause.');
  });

  it('never lets anybody else give the gift away', () => {
    expect(lineForTap('pip', script, 10, 'im Keller')).not.toContain('im Keller');
  });
});

describe('calendarTrack', () => {
  it('switches to the celebration once door 24 is solved', () => {
    expect(calendarTrack(false, false)).toBe('calendar');
    expect(calendarTrack(false, true)).toBe('calendar-quiet');
    expect(calendarTrack(true, false)).toBe('celebration');
    expect(calendarTrack(true, true)).toBe('celebration-quiet');
  });
});

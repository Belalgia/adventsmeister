import { allChallengeIds, getChallenge } from '../challenges/registry.ts';
import { matchesAnyAnswer } from '../core/answers/normalizeAnswer.ts';
import { lampsFor, lampValue } from '../core/binary/binary.ts';
import { cluesOf, countSolutions, gridFromPattern } from '../core/nonogram/nonogram.ts';
import { DOOR_ORDER, doorColor } from './calendarLayout.ts';
import { caesarShift } from '../core/cipher/caesar.ts';
import { DOORS } from './doors.ts';
import { layoutCookiePlate, walkArrows } from '../features/door/entryKeys/riddleArtLayout.ts';
import { FINALE_CLUES, FINALE_PATTERN } from './finale.ts';

describe('door content', () => {
  it('has exactly the doors 1 to 24', () => {
    expect(DOORS.map((door) => door.number)).toEqual(Array.from({ length: 24 }, (_, index) => index + 1));
  });

  it('references only existing challenges, each at most once', () => {
    const ids = DOORS.map((door) => door.challengeId);
    ids.forEach((id) => expect(() => getChallenge(id)).not.toThrow());
    expect(new Set(ids).size).toBe(ids.length);
    expect(allChallengeIds()).toEqual(expect.arrayContaining(ids));
  });

  it('hands out all 40 nonogram clues exactly once, and the padlock code behind door 24', () => {
    const labels = DOORS.flatMap((door) => (door.reward.kind === 'fragment' ? [...door.reward.labels] : []));
    expect(labels).toHaveLength(40);
    expect(new Set(labels)).toEqual(new Set(FINALE_CLUES.keys()));
    DOORS.forEach((door) => {
      if (door.reward.kind === 'fragment') {
        const expected = door.reward.labels.map((label) => `${label}: ${FINALE_CLUES.get(label) ?? ''}`).join('\n');
        expect(door.reward.text).toBe(expected);
      }
    });
    expect(DOORS[23]?.reward).toEqual({ kind: 'padlockCode' });
  });

  it('keeps the fixed fragment mapping of plan v2 (players write these down, it must never change)', () => {
    const mapping = Object.fromEntries(
      DOORS.flatMap((door) => (door.reward.kind === 'fragment' ? [[door.number, door.reward.labels.join(' ')]] : [])),
    );
    expect(mapping).toEqual({
      1: 'Z10', 2: 'S3', 3: 'Z17', 4: 'S14', 5: 'Z5 S9', 6: 'Z13 S18', 7: 'Z2', 8: 'S6', 9: 'Z19', 10: 'S11',
      11: 'Z8 S1', 12: 'Z15 S16', 13: 'Z4 S7', 14: 'Z11 S20', 15: 'Z1 S13', 16: 'Z18 S4', 17: 'Z7 S10',
      18: 'Z14 S2', 19: 'Z9 S17', 20: 'Z20 S8', 21: 'Z6 S15', 22: 'Z3 Z12 S5', 23: 'Z16 S12 S19',
    });
  });

  it('keeps the validated entry keys', () => {
    const prompts = DOORS.map((door) => door.entryKey.prompt);
    expect(prompts[16]).toBe('Das Wort geht hier eindeutig einen Schritt zu weit: AJNUTUFSO');
    expect(caesarShift('ZIMTSTERN', 1)).toBe('AJNUTUFSO');
  });

  it('gives every challenge a rule: one attempt, then the cooldown', () => {
    DOORS.forEach((door) => expect(getChallenge(door.challengeId).rule, door.challengeId).toBeTruthy());
  });

  it('accepts the intended answer of every entry key', () => {
    DOORS.forEach((door) => {
      const key = door.entryKey;
      switch (key.kind) {
        case 'text':
        case 'nonogram':
          expect(key.acceptedAnswers.length).toBeGreaterThan(0);
          expect(matchesAnyAnswer(key.acceptedAnswers[0] ?? '', key.acceptedAnswers)).toBe(true);
          break;
        case 'choice':
          expect(key.options).toContain(key.correctOption);
          break;
        case 'lamps':
          expect(lampValue(lampsFor(key.target, key.placeValues), key.placeValues)).toBe(key.target);
          break;
      }
    });
  });

  it('solves the riddles correctly', () => {
    const answerOf = (number: number) => {
      const key = DOORS[number - 1]?.entryKey;
      return key && (key.kind === 'text' || key.kind === 'nonogram') ? key.acceptedAnswers : [];
    };
    expect(matchesAnyAnswer('⭐🔔🔔🔔🔔', answerOf(2))).toBe(true);
    expect(matchesAnyAnswer('Zuckerstange', answerOf(3))).toBe(true);
    expect(matchesAnyAnswer('10', answerOf(5))).toBe(true);
    expect(matchesAnyAnswer('7:30', answerOf(6))).toBe(true);
    expect(matchesAnyAnswer('Halb acht', answerOf(6))).toBe(true);
    expect(matchesAnyAnswer('4:30', answerOf(6))).toBe(false);
    expect(matchesAnyAnswer('9', answerOf(8))).toBe(true);
    expect(matchesAnyAnswer('0+4=4', answerOf(10))).toBe(true);
    expect(matchesAnyAnswer('8 - 4 = 4', answerOf(10))).toBe(true);
    expect(matchesAnyAnswer('rentier', answerOf(11))).toBe(true);
    expect(matchesAnyAnswer('2', answerOf(13))).toBe(true);
    expect(matchesAnyAnswer('144', answerOf(14))).toBe(true);
    expect(matchesAnyAnswer('12', answerOf(15))).toBe(true);
    expect(matchesAnyAnswer('500.500', answerOf(16))).toBe(true);
    expect(matchesAnyAnswer('b2', answerOf(19))).toBe(true);
    expect(matchesAnyAnswer('XVI', answerOf(20))).toBe(true);
    expect(matchesAnyAnswer('4', answerOf(1))).toBe(true);
    expect(matchesAnyAnswer('vier', answerOf(1))).toBe(true);
    expect(matchesAnyAnswer('5', answerOf(1))).toBe(false);
    expect(matchesAnyAnswer('Zimtstern', answerOf(17))).toBe(true);
    expect(matchesAnyAnswer('6', answerOf(21))).toBe(true);
    expect(matchesAnyAnswer('0,05', answerOf(22))).toBe(true);
    expect(matchesAnyAnswer('30', answerOf(23))).toBe(true);
    expect(matchesAnyAnswer('60', answerOf(23))).toBe(false);
    expect(matchesAnyAnswer('Weihnachtsbaum', answerOf(24))).toBe(true);
    expect(matchesAnyAnswer('Tannenbaum', answerOf(24))).toBe(false);
  });

  it('matches the arrow riddle and the lamp riddle with their pictures', () => {
    const arrows = DOORS[18]?.entryKey;
    if (arrows?.kind !== 'text' || arrows.art?.kind !== 'arrowGrid') {
      throw new Error('Door 19 should be the arrow riddle.');
    }
    const sequence = arrows.prompt.replace(/[^→←↑↓]/g, '');
    expect(walkArrows(arrows.art.start, sequence)).toBe(arrows.acceptedAnswers[0]);
    const lamps = DOORS[17]?.entryKey;
    if (lamps?.kind !== 'lamps') {
      throw new Error('Door 18 should be the lamp riddle.');
    }
    // 8 lamps, worth 128 down to 1, without numbers on them; 40 = lamps 3 and 5 on.
    expect(lamps.placeValues).toEqual([128, 64, 32, 16, 8, 4, 2, 1]);
    expect(lamps.target).toBe(40);
    expect(lamps.hideValues).toBe(true);
  });

  it('draws exactly as many cookies as the plate riddle says', () => {
    const key = DOORS[7]?.entryKey;
    if (key?.art?.kind !== 'cookiePlate' || key.kind !== 'text') {
      throw new Error('Door 8 should be the cookie plate.');
    }
    const cookies = layoutCookiePlate(key.art.hearts, key.art.others, key.art.seed);
    expect(cookies).toHaveLength(key.art.hearts + key.art.others);
    expect(String(cookies.filter((cookie) => cookie.isHeart).length)).toBe(key.acceptedAnswers[0]);
  });

  it('gives every picture option a picture and the right choice among the options', () => {
    DOORS.forEach((door) => {
      const key = door.entryKey;
      if (key.kind === 'choice') {
        expect(key.options).toContain(key.correctOption);
        if (key.optionArt) {
          expect(key.optionArt).toHaveLength(key.options.length);
        }
      }
    });
    // Door 4: exactly one snowman casts the shadow, and it is the right option.
    const shadowKey = DOORS[3]?.entryKey;
    if (shadowKey?.kind !== 'choice' || shadowKey.art?.kind !== 'snowman' || !shadowKey.optionArt) {
      throw new Error('Door 4 should be the shadow riddle.');
    }
    const shadowLook = JSON.stringify(shadowKey.art.look);
    const matching = shadowKey.optionArt.flatMap((art, index) =>
      art.kind === 'snowman' && JSON.stringify(art.look) === shadowLook ? [shadowKey.options[index]] : [],
    );
    expect(matching).toEqual([shadowKey.correctOption]);
  });
});

describe('finale nonogram', () => {
  it('is a 20 × 20 picture with exactly one solution', () => {
    expect(FINALE_PATTERN).toHaveLength(20);
    FINALE_PATTERN.forEach((row) => expect(row).toHaveLength(20));
    expect(countSolutions(cluesOf(gridFromPattern(FINALE_PATTERN)))).toBe(1);
  });
});

describe('calendar layout', () => {
  it('places every door exactly once', () => {
    expect([...DOOR_ORDER].sort((a, b) => a - b)).toEqual(Array.from({ length: 24 }, (_, index) => index + 1));
  });

  it('colours door 24 black and cycles the other colours', () => {
    expect(doorColor(24)).toBe('black');
    expect(doorColor(7)).toBe('red');
    expect(doorColor(15)).toBe('pine');
    expect(doorColor(3)).toBe('cream');
  });
});

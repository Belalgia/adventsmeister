import { allChallengeIds, getChallenge } from '../challenges/registry.ts';
import { matchesAnyAnswer } from '../core/answers/normalizeAnswer.ts';
import { lampsFor, lampValue } from '../core/binary/binary.ts';
import { cluesOf, countSolutions, gridFromPattern } from '../core/nonogram/nonogram.ts';
import { DOOR_ORDER, doorColor } from './calendarLayout.ts';
import { caesarShift } from '../core/cipher/caesar.ts';
import { DOORS, earnedClues } from './doors.ts';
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

  it('hands out all 23 finale fragments exactly once, and the padlock code behind door 24', () => {
    const labels = DOORS.flatMap((door) => (door.reward.kind === 'fragment' ? [door.reward.label] : []));
    expect(labels).toHaveLength(23);
    expect(new Set(labels)).toEqual(new Set(FINALE_CLUES.keys()));
    DOORS.forEach((door) => {
      if (door.reward.kind === 'fragment') {
        expect(door.reward.text).toBe(`${door.reward.label}: ${FINALE_CLUES.get(door.reward.label) ?? ''}`);
      }
    });
    expect(DOORS[23]?.reward).toEqual({ kind: 'padlockCode' });
  });

  it('fills in the clues of door 24 for solved doors only', () => {
    expect(earnedClues(() => false).size).toBe(0);
    expect(earnedClues(() => true).size).toBe(23);
    const onlyDoorOne = earnedClues((number) => number === 1);
    expect([...onlyDoorOne.keys()]).toEqual(['Z4']);
    expect(onlyDoorOne.get('Z4')).toBe(FINALE_CLUES.get('Z4'));
  });

  it('keeps the validated entry keys', () => {
    const prompts = DOORS.map((door) => door.entryKey.prompt);
    expect(prompts[0]).toBe('21, 34, 55, 89, ?');
    expect(prompts[15]).toBe('23, 29, 31, 37, ?');
    expect(prompts[16]).toBe('Das Wort geht hier einen Schritt zu weit: AJNUTUFSO');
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
    expect(matchesAnyAnswer('144', answerOf(1))).toBe(true);
    expect(matchesAnyAnswer('41', answerOf(16))).toBe(true);
    expect(matchesAnyAnswer('Zimtstern', answerOf(17))).toBe(true);
    expect(matchesAnyAnswer('4', answerOf(4))).toBe(true);
    expect(matchesAnyAnswer('Leben', answerOf(6))).toBe(true);
    expect(matchesAnyAnswer('xxiv', answerOf(10))).toBe(true);
    expect(matchesAnyAnswer('0,05', answerOf(21))).toBe(true);
    expect(matchesAnyAnswer('Vorhängeschloss', answerOf(24))).toBe(true);
    expect(matchesAnyAnswer('Baum', answerOf(24))).toBe(false);
  });
});

describe('finale nonogram', () => {
  it('is a 12 × 11 picture with exactly one solution', () => {
    expect(FINALE_PATTERN).toHaveLength(12);
    FINALE_PATTERN.forEach((row) => expect(row).toHaveLength(11));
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

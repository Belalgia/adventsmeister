import { matchesAnyAnswer, normalizeAnswer } from './answers/normalizeAnswer.ts';
import { lampValue, lampsFor } from './binary/binary.ts';
import { caesarShift } from './cipher/caesar.ts';
import { cluesOf, countSolutions, formatClue, gridFromPattern, lineClue } from './nonogram/nonogram.ts';
import { createRandom, shuffle } from './random.ts';
import { possessive } from './text/possessive.ts';

describe('answer normalisation', () => {
  it('ignores case, whitespace, umlauts and punctuation', () => {
    expect(normalizeAnswer('  Vorhängeschloss! ')).toBe('vorhaengeschloss');
    expect(normalizeAnswer('0,05')).toBe('0.05');
    expect(normalizeAnswer('1  3   7 9')).toBe('1 3 7 9');
  });

  it('matches any accepted answer and never an empty input', () => {
    expect(matchesAnyAnswer('leben', ['LEBEN'])).toBe(true);
    expect(matchesAnyAnswer('Lebe', ['LEBEN'])).toBe(false);
    expect(matchesAnyAnswer('   ', [''])).toBe(false);
  });
});

describe('binary lamps', () => {
  it('converts between lamps and numbers', () => {
    expect(lampValue([false, true, true, false], [8, 4, 2, 1])).toBe(6);
    expect(lampsFor(13, [8, 4, 2, 1])).toEqual([true, true, false, true]);
  });
});

describe('caesar cipher', () => {
  it('shifts letters and keeps other characters', () => {
    expect(caesarShift('SCHNEE', 1)).toBe('TDIOFF');
    expect(caesarShift('TDIOFF', -1)).toBe('SCHNEE');
    expect(caesarShift('XYZ, ok', 3)).toBe('ABC, RN');
  });
});

describe('nonogram helpers', () => {
  it('computes line clues', () => {
    expect(lineClue([true, true, false, true])).toEqual([2, 1]);
    expect(lineClue([false, false])).toEqual([]);
    expect(formatClue([])).toBe('0');
  });

  it('detects unique and ambiguous puzzles', () => {
    const unique = cluesOf(gridFromPattern(['##', '#.']));
    expect(countSolutions(unique)).toBe(1);
    const ambiguous = cluesOf(gridFromPattern(['#.', '.#']));
    expect(countSolutions(ambiguous)).toBe(2);
  });
});

describe('random helpers', () => {
  it('is deterministic for a seed and shuffles without losing items', () => {
    const first = shuffle([1, 2, 3, 4, 5], createRandom(3));
    const second = shuffle([1, 2, 3, 4, 5], createRandom(3));
    expect(first).toEqual(second);
    expect([...first].sort()).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('possessive', () => {
  it('builds the German genitive for the headline', () => {
    expect(possessive('Anna')).toBe('Annas');
    expect(possessive('Klaus')).toBe('Klaus’');
  });
});

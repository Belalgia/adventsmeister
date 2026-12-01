import { createRandom } from '../../core/random.ts';
import { fastestCrossing } from '../bridge/bridgeLogic.ts';
import { createHats, insertAt, isGrouped, safeGaps } from '../caveHats/caveHatsLogic.ts';
import { solutions } from '../circuit/circuitLogic.ts';
import { minimumJugActions } from '../jugs/jugsLogic.ts';
import { isWinningPosition, optimalTake } from '../nim/nimLogic.ts';
import { fitsThrough, startState, step } from '../snowball/snowballLogic.ts';
import {
  ADVENTURE_ASSEMBLY,
  ADVENTURE_BRIDGE,
  ADVENTURE_CAVE,
  ADVENTURE_CIRCUIT,
  ADVENTURE_ESCAPE,
  ADVENTURE_JUGS,
  ADVENTURE_NIM,
  ADVENTURE_PACKING,
  ADVENTURE_RADIO,
  ADVENTURE_ROUTE,
  ADVENTURE_SECRET_SCRIPT,
  ADVENTURE_STORM,
} from './adventureLevels.ts';
import { actStatus, codeWord, lettersOfCode, personalize, positionOfCheckpoint, revealedLetters } from './adventureLogic.ts';
import { ACTS, EPILOGUE, type Scene } from './adventureStory.ts';
import { planToys, travelMs } from './games/assemblyLineLogic.ts';
import { chestCode, ESCAPE_START, tryChestCode, tryDoor } from './games/escapeRoomLogic.ts';
import { fits, isPacked, normalize, rotate, type Placement } from './games/packingLogic.ts';
import { decrypt, encrypt, sameMessage } from './games/radioLogic.ts';
import { minutesBetween, routeMinutes, shortestMinutes } from './games/routeLogic.ts';
import { decodeWith, isDecoded, symbolOf, symbolsOnSigns } from './games/secretScriptLogic.ts';

function allScenes(): Scene[] {
  return [...ACTS.flatMap((act) => act.steps.flatMap((step) => (step.type === 'scene' ? [step.scene] : []))), ...EPILOGUE];
}

describe('adventure act 1: the liberation', () => {
  it('opens the chest only with the lit candles, then the door', () => {
    expect(chestCode(ADVENTURE_ESCAPE)).toBe('314');
    // Counting every candle instead of the lit ones gives a wrong code.
    expect(ADVENTURE_ESCAPE.candles.map((group) => group.candles.length).join('')).not.toBe('314');
    const wrong = tryChestCode(ADVENTURE_ESCAPE, ESCAPE_START, '546');
    expect(wrong.wrongCodes).toBe(1);
    expect(tryDoor(wrong).escaped).toBe(false);
    expect(tryDoor(tryChestCode(ADVENTURE_ESCAPE, ESCAPE_START, '314')).escaped).toBe(true);
  });

  it('lets the cave strategy line up all elves', () => {
    const hats = createHats(ADVENTURE_CAVE.elves, ADVENTURE_CAVE.minPerColor, createRandom(9));
    const line = hats.reduce<typeof hats>((current, hat) => insertAt(current, safeGaps(current)[0] ?? 0, hat), []);
    expect(isGrouped(line)).toBe(true);
  });
});

describe('adventure act 2: the way home', () => {
  it('uses 26 different symbols; the known sign teaches 5 of the 12 letters of the message', () => {
    const level = ADVENTURE_SECRET_SCRIPT;
    expect(new Set(level.symbols).size).toBe(26);
    const needed = new Set(level.message.replaceAll(' ', ''));
    const known = new Set(level.knownWord);
    expect(needed.size).toBe(12);
    expect([...needed].filter((letter) => known.has(letter))).toHaveLength(5);
    expect(symbolsOnSigns(level)).toHaveLength(14);
  });

  it('accepts the message only when every symbol is right', () => {
    const level = ADVENTURE_SECRET_SCRIPT;
    const right = new Map([...new Set(level.message.replaceAll(' ', ''))].map((letter) => [symbolOf(level, letter), letter]));
    expect(isDecoded(level, right)).toBe(true);
    const wrong = new Map(right);
    wrong.set(symbolOf(level, 'C'), 'K');
    expect(isDecoded(level, wrong)).toBe(false);
    expect(decodeWith(level, new Map())).toBe('········ ······ ··· ·····');
  });

  it('has an exactly reachable bridge limit and a winnable cookie duel', () => {
    expect(fastestCrossing(ADVENTURE_BRIDGE.times)).toBe(ADVENTURE_BRIDGE.limit);
    expect(isWinningPosition(ADVENTURE_NIM.start, ADVENTURE_NIM.maxTake)).toBe(true);
    expect(optimalTake(ADVENTURE_NIM.start, ADVENTURE_NIM.maxTake)).toBe(2);
  });
});

describe('adventure act 3: the workshop', () => {
  it('has exactly one switch position and a reachable mulled wine', () => {
    expect(solutions(ADVENTURE_CIRCUIT.lamps.map((lamp) => lamp.expression), ADVENTURE_CIRCUIT.switches)).toHaveLength(1);
    expect(minimumJugActions(ADVENTURE_JUGS.capacities, ADVENTURE_JUGS.target)).toBe(8);
    expect(ADVENTURE_JUGS.maxSteps).toBeGreaterThanOrEqual(8);
  });

  it('speeds the belt up from slow to fast and never sends the same toy twice in a row', () => {
    expect(travelMs(ADVENTURE_ASSEMBLY, 0)).toBe(ADVENTURE_ASSEMBLY.slowestMs);
    expect(travelMs(ADVENTURE_ASSEMBLY, ADVENTURE_ASSEMBLY.count - 1)).toBe(ADVENTURE_ASSEMBLY.fastestMs);
    const order = planToys(ADVENTURE_ASSEMBLY, createRandom(3));
    expect(order).toHaveLength(ADVENTURE_ASSEMBLY.count);
    order.slice(1).forEach((toy, index) => expect(toy).not.toBe(order[index]));
  });
});

describe('adventure act 4: the last journey', () => {
  it('packs all presents into the hold without a gap', () => {
    const cells = ADVENTURE_PACKING.presents.reduce((sum, present) => sum + present.shape.length, 0);
    expect(cells).toBe(ADVENTURE_PACKING.rows * ADVENTURE_PACKING.columns);
    // One packing that works, as the level was designed.
    const solution: Placement[] = [
      { present: 0, shape: normalize(ADVENTURE_PACKING.presents[0]?.shape ?? []), row: 0, column: 0 },
      { present: 1, shape: normalize(ADVENTURE_PACKING.presents[1]?.shape ?? []), row: 0, column: 3 },
      { present: 2, shape: normalize(ADVENTURE_PACKING.presents[2]?.shape ?? []), row: 1, column: 0 },
      { present: 3, shape: normalize(ADVENTURE_PACKING.presents[3]?.shape ?? []), row: 1, column: 1 },
      { present: 4, shape: normalize(ADVENTURE_PACKING.presents[4]?.shape ?? []), row: 2, column: 3 },
      { present: 5, shape: normalize(ADVENTURE_PACKING.presents[5]?.shape ?? []), row: 3, column: 2 },
    ];
    const placed: Placement[] = [];
    solution.forEach((placement) => {
      expect(fits(ADVENTURE_PACKING, placed, placement)).toBe(true);
      placed.push(placement);
    });
    expect(isPacked(ADVENTURE_PACKING, placed)).toBe(true);
  });

  it('turns shapes in quarter steps', () => {
    const l = normalize([[0, 0], [1, 0], [2, 0], [2, 1]]);
    expect(rotate(rotate(rotate(rotate(l))))).toEqual(l);
    expect(rotate(l)).toEqual(normalize([[0, 0], [0, 1], [0, 2], [1, 0]]));
  });

  it('has a quickest route of 13 minutes that the greedy route misses', () => {
    expect(shortestMinutes(ADVENTURE_ROUTE)).toBe(13);
    expect(routeMinutes(ADVENTURE_ROUTE, ['nordpol', 'polarlicht', 'tannenwald', 'zuhause'])).toBe(13);
    // Always flying to the nearest place: Polarlicht, Wolkenburg, Sternwarte, home.
    expect(routeMinutes(ADVENTURE_ROUTE, ['nordpol', 'polarlicht', 'wolkenburg', 'sternwarte', 'zuhause'])).toBe(16);
    expect(minutesBetween(ADVENTURE_ROUTE, 'nordpol', 'zuhause')).toBeNull();
  });

  it('decrypts the radio message with the keyword', () => {
    expect(decrypt(ADVENTURE_RADIO.ciphertext, ADVENTURE_RADIO.keyword)).toBe('LADET MICH EIN');
    expect(encrypt('ABC', 'B')).toBe('BCD');
    expect(sameMessage('ladet mich ein!', 'LADET MICH EIN')).toBe(true);
  });

  it('lets the sled through every gap of the storm, and stops it at a cloud', () => {
    let state = startState();
    for (let frame = 0; frame < 3000 && state.status === 'rolling'; frame += 1) {
      state = step(ADVENTURE_STORM, state, ADVENTURE_STORM.gates[state.passed]?.center ?? 0.5, 1 / 60);
    }
    expect(state.status).toBe('finished');
    ADVENTURE_STORM.gates.forEach((gate) => expect(fitsThrough(gate, gate.center, ADVENTURE_STORM.startRadius + 0.04)).toBe(true));
  });
});

describe('adventure story', () => {
  it('has four acts with 2, 3, 3 and 4 games, each ending with its golden letter', () => {
    expect(ACTS.map((act) => act.steps.filter((step) => step.type === 'game').length)).toEqual([2, 3, 3, 4]);
    ACTS.forEach((act) => {
      const letterScenes = act.steps.filter((step) => step.type === 'scene' && step.scene.text.includes('{letter}'));
      expect(letterScenes).toHaveLength(1);
    });
  });

  it('lets Fips explain every game right before it, with a detailed option', () => {
    ACTS.forEach((act) => {
      act.steps.forEach((step, index) => {
        if (step.type === 'game' && step.game !== 'nim') {
          const before = act.steps[index - 1];
          expect(before?.type).toBe('scene');
          if (before?.type === 'scene') {
            expect(before.scene.speaker).toBe('Fips');
            expect(before.scene.choices?.map((choice) => choice.label)).toContain('Erklär’s mir genau');
          }
        }
      });
    });
  });

  it('talks to the player by name, never names her in the code, never hints at a number code and uses no em dash', () => {
    const texts = allScenes().flatMap((scene) => [scene.text, ...(scene.choices ?? []).flatMap((choice) => [choice.label, choice.reply])]);
    expect(texts.some((text) => text.includes('{name}'))).toBe(true);
    texts.forEach((text) => {
      expect(text).not.toContain('—');
      expect(text.toLowerCase()).not.toMatch(/zahlenschloss|ziffer|zahlencode/);
    });
    expect(personalize('Hallo {name}, {letter}!', 'Testname', 'G')).toBe('Hallo Testname, G!');
    const ending = EPILOGUE.map((scene) => scene.text).join(' ');
    expect(ending).toContain('Gabe ist der Schlüssel zu deinem Geschenk');
    expect(ending).toContain('bei dir zu Hause');
  });
});

describe('golden letters', () => {
  it('turns every digit into its letter of the alphabet', () => {
    expect(lettersOfCode('7125')).toEqual(['G', 'A', 'B', 'E']);
    expect(codeWord('7125')).toBe('GABE');
    expect(lettersOfCode('0')).toEqual(['?']);
  });

  it('reveals one letter per finished act', () => {
    expect(revealedLetters('7125', 2)).toEqual(['G', 'A', '?', '?']);
    expect(actStatus(1, 1)).toBe('current');
    expect(actStatus(0, 1)).toBe('done');
  });

  it('turns a saved number of solved games into act and game', () => {
    expect(positionOfCheckpoint([2, 3, 3, 4], 0)).toEqual({ act: 0, gameInAct: 0 });
    expect(positionOfCheckpoint([2, 3, 3, 4], 2)).toEqual({ act: 1, gameInAct: 0 });
    expect(positionOfCheckpoint([2, 3, 3, 4], 6)).toEqual({ act: 2, gameInAct: 1 });
    expect(positionOfCheckpoint([2, 3, 3, 4], 12)).toEqual({ act: 4, gameInAct: 0 });
  });
});

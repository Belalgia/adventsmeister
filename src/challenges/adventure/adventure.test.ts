import { caesarShift } from '../../core/cipher/caesar.ts';
import { fastestCrossing } from '../bridge/bridgeLogic.ts';
import { createHats, insertAt, isGrouped, safeGaps } from '../caveHats/caveHatsLogic.ts';
import { solutions } from '../circuit/circuitLogic.ts';
import { minimumMoves } from '../hanoi/hanoiLogic.ts';
import { minimumJugActions } from '../jugs/jugsLogic.ts';
import { createFromPresses, isAllOff, toggleAt } from '../lightsOut/lightsOutLogic.ts';
import { isWinningPosition, optimalTake } from '../nim/nimLogic.ts';
import { createRandom } from '../../core/random.ts';
import {
  ADVENTURE_BRIDGE,
  ADVENTURE_CAESAR,
  ADVENTURE_CAVE,
  ADVENTURE_CIRCUIT,
  ADVENTURE_HANOI,
  ADVENTURE_JUGS,
  ADVENTURE_LIGHTS,
  ADVENTURE_NIM,
  ADVENTURE_SIMON,
} from './adventureLevels.ts';
import { codePartOfStation, personalize, revealedCodeParts, stationStatus } from './adventureLogic.ts';
import { EPILOGUE, STATIONS, type Scene } from './adventureStory.ts';

/** Fewest presses that switch off a Lights Out board (brute force, fine up to 4×4). */
function fewestLightsOutPresses(size: number, presses: readonly number[]): number {
  const start = createFromPresses(size, presses);
  const cellCount = size * size;
  let best = Number.POSITIVE_INFINITY;
  for (let mask = 0; mask < 2 ** cellCount; mask += 1) {
    let grid = start;
    let count = 0;
    for (let cell = 0; cell < cellCount; cell += 1) {
      if ((mask & (1 << cell)) !== 0) {
        grid = toggleAt(grid, size, cell);
        count += 1;
      }
    }
    if (isAllOff(grid)) {
      best = Math.min(best, count);
    }
  }
  return best;
}

function allScenes(): Scene[] {
  return [
    ...STATIONS.flatMap((station) => station.steps.flatMap((step) => (step.type === 'scene' ? [step.scene] : []))),
    ...EPILOGUE,
  ];
}

describe('adventure levels are fair', () => {
  it('station 1: the note decodes by turning right, within the turns', () => {
    expect(caesarShift(ADVENTURE_CAESAR.ciphertext, -6)).toBe(ADVENTURE_CAESAR.plaintext);
    expect(ADVENTURE_CAESAR.maxTurns).toBeGreaterThanOrEqual(6);
    expect(ADVENTURE_CAESAR.maxTurns).toBeLessThan(26 - 6);
    expect(minimumJugActions(ADVENTURE_JUGS.capacities, ADVENTURE_JUGS.target)).toBe(8);
    expect(ADVENTURE_JUGS.maxSteps).toBeGreaterThanOrEqual(8);
  });

  it('station 2: the cave strategy works and the bridge limit is exactly reachable', () => {
    const hats = createHats(ADVENTURE_CAVE.elves, ADVENTURE_CAVE.minPerColor, createRandom(9));
    const line = hats.reduce<typeof hats>((current, hat) => insertAt(current, safeGaps(current)[0] ?? 0, hat), []);
    expect(isGrouped(line)).toBe(true);
    expect(fastestCrossing(ADVENTURE_BRIDGE.times)).toBe(ADVENTURE_BRIDGE.limit);
  });

  it('station 3: one switch position, a solvable light chain, a longer bell song', () => {
    const found = solutions(
      ADVENTURE_CIRCUIT.lamps.map((lamp) => lamp.expression),
      ADVENTURE_CIRCUIT.switches,
    );
    expect(found).toHaveLength(1);
    expect(fewestLightsOutPresses(ADVENTURE_LIGHTS.size, ADVENTURE_LIGHTS.startPresses)).toBe(5);
    expect(ADVENTURE_LIGHTS.maxMoves).toBeGreaterThanOrEqual(5);
    expect(ADVENTURE_SIMON.finalLength).toBeGreaterThan(7);
  });

  it('station 4: the stack fits the move limit and the duel can be won by the player', () => {
    expect(minimumMoves(ADVENTURE_HANOI.discs)).toBe(31);
    expect(ADVENTURE_HANOI.maxMoves).toBeGreaterThanOrEqual(31);
    expect(isWinningPosition(ADVENTURE_NIM.start, ADVENTURE_NIM.maxTake)).toBe(true);
    expect(optimalTake(ADVENTURE_NIM.start, ADVENTURE_NIM.maxTake)).toBe(2);
  });
});

describe('adventure story', () => {
  it('has four stations with two or three games each and ends every station with a scene', () => {
    expect(STATIONS).toHaveLength(4);
    STATIONS.forEach((station) => {
      const games = station.steps.filter((step) => step.type === 'game');
      expect(games.length).toBeGreaterThanOrEqual(2);
      expect(games.length).toBeLessThanOrEqual(3);
      expect(station.steps[station.steps.length - 1]?.type).toBe('scene');
    });
  });

  it('talks to the player by name and never contains a real name or an em dash', () => {
    const texts = allScenes().flatMap((scene) => [scene.text, ...(scene.choices ?? []).map((choice) => choice.reply)]);
    expect(texts.filter((text) => text.includes('{name}')).length).toBeGreaterThanOrEqual(8);
    texts.forEach((text) => expect(text).not.toContain('—'));
    expect(personalize('Hallo {name}, {name}!', 'Anna')).toBe('Hallo Anna, Anna!');
  });
});

describe('adventure code reveal', () => {
  it('reveals one digit per station', () => {
    expect([0, 1, 2, 3].map((index) => codePartOfStation('4711', index, 4))).toEqual(['4', '7', '1', '1']);
    expect(revealedCodeParts('4711', 0, 4)).toEqual(['?', '?', '?', '?']);
    expect(revealedCodeParts('4711', 2, 4)).toEqual(['4', '7', '?', '?']);
    expect(revealedCodeParts('4711', 4, 4)).toEqual(['4', '7', '1', '1']);
  });

  it('never loses digits of a longer code', () => {
    expect(revealedCodeParts('123456', 4, 4).join('')).toBe('123456');
  });

  it('knows which station is next', () => {
    expect([0, 1, 2, 3].map((index) => stationStatus(index, 1))).toEqual(['done', 'current', 'locked', 'locked']);
  });
});

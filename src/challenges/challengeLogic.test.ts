import { cluesOf, countSolutions, gridFromPattern } from '../core/nonogram/nonogram.ts';
import { createRandom } from '../core/random.ts';
import { BALL_SORT_MAX_SWAPS, BALL_SORT_START } from './ballSort/ballSortLevel.ts';
import { countInversions, isAscending, swapNeighbours } from './ballSort/ballSortLogic.ts';
import { BRIDGE_LIMIT, BRIDGE_TIMES } from './bridge/bridgeLevel.ts';
import { canCross, createBridge, cross, everyoneAcross, fastestCrossing } from './bridge/bridgeLogic.ts';
import { CAESAR_CIPHERTEXT, CAESAR_KEY, CAESAR_MAX_TURNS, CAESAR_PLAINTEXT } from './caesarWheel/caesarWheelLevel.ts';
import { caesarShift } from '../core/cipher/caesar.ts';
import { CAVE_ELVES, CAVE_MIN_PER_COLOR } from './caveHats/caveHatsLevel.ts';
import { createHats, insertAt, isGrouped, safeGaps } from './caveHats/caveHatsLogic.ts';
import { CIRCUIT_LEVEL } from './circuit/circuitLevel.ts';
import { and, describe as describeExpression, evaluate, not, or, solutions, sw } from './circuit/circuitLogic.ts';
import { HANOI_DISCS, HANOI_MAX_MOVES } from './hanoi/hanoiLevel.ts';
import { canMoveDisc, createTowers, isHanoiSolved, minimumMoves, moveDisc } from './hanoi/hanoiLogic.ts';
import { createHigherLower, feedbackFor, guessesLeft, isValidGuess, remainingRange } from './higherLower/higherLowerLogic.ts';
import { JUGS_CAPACITIES, JUGS_MAX_STEPS, JUGS_TARGET } from './jugs/jugsLevel.ts';
import { applyJugAction, minimumJugActions, reachesTarget } from './jugs/jugsLogic.ts';
import { LIGHTS_OUT_LEVEL } from './lightsOut/lightsOutLevel.ts';
import { createFromPresses, isAllOff, toggleAt } from './lightsOut/lightsOutLogic.ts';
import { createSecret, isSolved, scoreGuess } from './mastermind/mastermindLogic.ts';
import { closeOpenCards, countMismatches, createMemoryGame, flipCard, isMemoryComplete } from './memory/memoryLogic.ts';
import { MINI_NONOGRAM_LEVEL, TREE_NONOGRAM_LEVEL } from './miniNonogram/miniNonogramLevel.ts';
import { MIRROR_BEAM_LEVEL } from './mirrorBeam/mirrorBeamLevel.ts';
import { flipMirrorAt, minimumFlips, reflect, traceBeam } from './mirrorBeam/mirrorBeamLogic.ts';
import { MORGEN_KOMMT_SONG, SONG_SIMON_CONFIG } from './simon/simonSong.ts';
import { SOUND_STORY_LEVEL } from './soundStory/soundStoryLevel.ts';
import { checkTaps, planStories } from './soundStory/soundStoryLogic.ts';
import { STORY_SOUND_NAMES } from './soundStory/soundStorySounds.ts';
import { ZOOM_OUT_LEVEL } from './zoomOut/zoomOutLevel.ts';
import { planRounds } from './zoomOut/zoomOutLogic.ts';
import { ART_NAMES } from '../ui/art/artCatalog.tsx';
import { HOUSE_EDGES, drawTo, emptyDrawing, isHouseComplete, isStuck, type DrawingState } from './nikolausHouse/nikolausLogic.ts';
import { NIM_MAX_TAKE, NIM_START } from './nim/nimLevel.ts';
import { isValidTake, isWinningPosition, optimalTake } from './nim/nimLogic.ts';
import { QUEENS_COLORS, QUEENS_LEVEL } from './queens/queensLevel.ts';
import { checkQueens, countQueensSolutions, doubleTap, singleTap, swipeMark, type QueensCell } from './queens/queensLogic.ts';
import { createSequence, evaluateInput, totalRounds } from './simon/simonLogic.ts';
import { SLIDING_MAX_MOVES, SLIDING_SIZE, SLIDING_START } from './slidingPuzzle/slidingLevel.ts';
import { isSolvedTiles, moveTile, optimalMoveCount, solvedTiles } from './slidingPuzzle/slidingLogic.ts';
import { SOKOBAN_LEVEL, SOKOBAN_MAX_STEPS } from './sokoban/sokobanLevel.ts';
import { isSolvable, isSokobanSolved, move, parseLevel, shortestSolutionLength } from './sokoban/sokobanLogic.ts';
import { STAR_FLASH_LEVEL } from './starFlash/starFlashLevel.ts';
import { MYSTERY_CASE } from './mystery/mysteryLevel.ts';
import { possibleThieves, statementText, truthTable, wrongCells, type CellEntry } from './mystery/mysteryLogic.ts';
import { ICE_SLIDE_MAP, ICE_SLIDE_MAX_MOVES } from './iceSlide/iceSlideLevel.ts';
import { find, minimumMoves as minimumIcePushes, slide } from './iceSlide/iceSlideLogic.ts';
import { KNIGHT_TOUR_LEVEL } from './knightTour/knightTourLevel.ts';
import { findTour, isKnightJump } from './knightTour/knightTourLogic.ts';
import { PIPES_LEVEL } from './pipes/pipesLevel.ts';
import { minimumTurns, traceFlow } from './pipes/pipesLogic.ts';
import { REINDEER_PATH_LEVEL } from './reindeerPath/reindeerPathLevel.ts';
import { canExtend, isComplete, type Cell as PathCell } from './reindeerPath/reindeerPathLogic.ts';
import { encodeRow } from './runLength/runLengthLogic.ts';
import { TREE_DECOR_MISTAKES_PER_TREE, TREE_DECOR_TREES } from './treeDecor/treeDecorLevel.ts';
import { findMistakes } from './treeDecor/treeDecorLogic.ts';
import { MATCH3_LEVEL } from './match3/match3Level.ts';
import { collapse, collected, createBoard, findMatches, hasValidMove, isValidSwap, resolveCascade, swap, type Board as Match3Board } from './match3/match3Logic.ts';
import { PAPER_SNOWFLAKE_QUARTERS } from './paperSnowflake/paperSnowflakeLevel.ts';
import { createRound, unfold } from './paperSnowflake/paperSnowflakeLogic.ts';
import { SNOWBALL_COURSE } from './snowball/snowballLevel.ts';
import { fitsThrough, radiusAt, startState, step } from './snowball/snowballLogic.ts';
import { placeStars, planStarCounts } from './starFlash/starFlashLogic.ts';
import { TAKUZU_PUZZLE, TAKUZU_SIZE, TAKUZU_SOLUTION } from './takuzu/takuzuLevel.ts';
import { countTakuzuSolutions, faultyLines, isTakuzuSolved, parseTakuzu } from './takuzu/takuzuLogic.ts';
import { bestElfMove, emptyBoard, outcomeOf, place, type Board } from './ticTacToe/ticTacToeLogic.ts';
import { isWordValid, keyboardHints, scoreWord } from './wordGuess/wordGuessLogic.ts';

describe('memory', () => {
  it('matches pairs and finishes', () => {
    let game = createMemoryGame(['a', 'b'], createRandom(1));
    const indexOf = (motif: string, skip = -1) => game.cards.findIndex((card, index) => card.motif === motif && index !== skip);
    const firstA = indexOf('a');
    game = flipCard(game, firstA);
    game = flipCard(game, indexOf('a', firstA));
    expect(game.cards.filter((card) => card.matched)).toHaveLength(2);
    const firstB = indexOf('b');
    game = flipCard(game, firstB);
    game = flipCard(game, indexOf('b', firstB));
    expect(isMemoryComplete(game)).toBe(true);
    expect(game.moves).toBe(2);
  });

  it('keeps a wrong pair open until closed and blocks a third card', () => {
    let game = createMemoryGame(['a', 'b'], createRandom(2));
    const a = game.cards.findIndex((card) => card.motif === 'a');
    const b = game.cards.findIndex((card) => card.motif === 'b');
    game = flipCard(flipCard(game, a), b);
    expect(game.open).toEqual([a, b]);
    const third = game.cards.findIndex((_, index) => index !== a && index !== b);
    expect(flipCard(game, third)).toBe(game);
    expect(closeOpenCards(game).open).toEqual([]);
  });

  it('counts wrong pairs only', () => {
    let game = createMemoryGame(['a', 'b'], createRandom(2));
    const a = game.cards.findIndex((card) => card.motif === 'a');
    const b = game.cards.findIndex((card) => card.motif === 'b');
    game = closeOpenCards(flipCard(flipCard(game, a), b));
    expect(countMismatches(game)).toBe(1);
    const secondA = game.cards.findIndex((card, index) => card.motif === 'a' && index !== a);
    game = flipCard(flipCard(game, a), secondA);
    expect(countMismatches(game)).toBe(1);
  });
});

describe('simon', () => {
  const config = { buttonCount: 4, startLength: 2, finalLength: 3 };
  it('detects mistakes, finished rounds and the end', () => {
    const sequence = [1, 2, 3];
    expect(evaluateInput(sequence, config, 0, [0])).toBe('mistake');
    expect(evaluateInput(sequence, config, 0, [1])).toBe('continue');
    expect(evaluateInput(sequence, config, 0, [1, 2])).toBe('roundComplete');
    expect(evaluateInput(sequence, config, 1, [1, 2, 3])).toBe('gameComplete');
    expect(totalRounds(config)).toBe(2);
    expect(createSequence(config, createRandom(1))).toHaveLength(3);
  });
});

describe('lights out', () => {
  it('toggles neighbours and is solvable by repeating the start presses', () => {
    expect(toggleAt(Array(9).fill(false), 3, 4)).toEqual([false, true, false, true, true, true, false, true, false]);
    const start = createFromPresses(3, [0, 4, 8]);
    expect(isAllOff(start)).toBe(false);
    expect(isAllOff([0, 4, 8].reduce((grid, press) => toggleAt(grid, 3, press), start))).toBe(true);
  });

  it('door 13: the 4 × 4 level needs 7 moves at best', () => {
    const { size, startPresses } = LIGHTS_OUT_LEVEL;
    const start = createFromPresses(size, startPresses);
    const cellCount = size * size;
    let best = Number.POSITIVE_INFINITY;
    for (let mask = 0; mask < 2 ** cellCount; mask += 1) {
      const presses = Array.from({ length: cellCount }, (_, index) => index).filter((index) => (mask >> index) & 1);
      if (presses.length < best && isAllOff(presses.reduce((grid, press) => toggleAt(grid, size, press), start))) {
        best = presses.length;
      }
    }
    expect(best).toBe(7);
  });
});

describe('higher or lower', () => {
  it('gives feedback and narrows the range', () => {
    const state = { ...createHigherLower(42, 1, 100, 7), guesses: [50, 25] };
    expect(feedbackFor(state, 50)).toBe('lower');
    expect(feedbackFor(state, 25)).toBe('higher');
    expect(feedbackFor(state, 42)).toBe('correct');
    expect(remainingRange(state)).toEqual({ low: 26, high: 49 });
    expect(guessesLeft(state)).toBe(5);
    expect(isValidGuess(state, 0)).toBe(false);
    expect(isValidGuess(state, 2.5)).toBe(false);
  });

  it('can always be won within 7 guesses by halving', () => {
    for (let secret = 1; secret <= 100; secret += 1) {
      let low = 1;
      let high = 100;
      let guesses = 0;
      let state = createHigherLower(secret, 1, 100, 7);
      for (;;) {
        const guess = Math.floor((low + high) / 2);
        guesses += 1;
        state = { ...state, guesses: [...state.guesses, guess] };
        const feedback = feedbackFor(state, guess);
        if (feedback === 'correct') break;
        if (feedback === 'higher') low = guess + 1;
        else high = guess - 1;
      }
      expect(guesses).toBeLessThanOrEqual(7);
    }
  });
});

describe('mastermind', () => {
  it('scores exact and colour-only matches', () => {
    expect(scoreGuess([0, 1, 2, 3], [0, 1, 2, 3])).toEqual({ exact: 4, colorOnly: 0 });
    expect(scoreGuess([0, 1, 2, 3], [3, 2, 1, 0])).toEqual({ exact: 0, colorOnly: 4 });
    expect(scoreGuess([0, 1, 2, 3], [0, 0, 0, 0])).toEqual({ exact: 1, colorOnly: 0 });
    expect(isSolved({ exact: 4, colorOnly: 0 }, 4)).toBe(true);
  });

  it('creates secrets of distinct colours', () => {
    const secret = createSecret(5, 4, createRandom(9));
    expect(new Set(secret).size).toBe(4);
  });
});

describe('Haus vom Nikolaus', () => {
  function findEulerPath(state: DrawingState): DrawingState | null {
    if (isHouseComplete(state)) return state;
    for (let point = 0; point < 5; point += 1) {
      const result = drawTo(state, point);
      if (result.ok && result.state.path.length > state.path.length) {
        const found = findEulerPath(result.state);
        if (found) return found;
      }
    }
    return null;
  }

  it('can be drawn from a bottom corner but not from the roof', () => {
    const fromCorner = drawTo(emptyDrawing(), 0);
    expect(fromCorner.ok && findEulerPath(fromCorner.state)).toBeTruthy();
    const fromRoof = drawTo(emptyDrawing(), 4);
    expect(fromRoof.ok && findEulerPath(fromRoof.state)).toBe(null);
  });

  it('rejects missing or repeated lines and detects being stuck', () => {
    let state = emptyDrawing();
    const step = (point: number) => {
      const result = drawTo(state, point);
      if (!result.ok) throw new Error('invalid');
      state = result.state;
    };
    step(4);
    expect(drawTo(state, 0).ok).toBe(false);
    step(3);
    expect(drawTo(state, 4).ok).toBe(false);
    expect(HOUSE_EDGES).toHaveLength(8);
    step(2);
    step(4);
    expect(isStuck(state)).toBe(true);
  });
});

describe('sliding puzzle', () => {
  it('ships a start that needs 12 moves, well within the limit', () => {
    expect(isSolvedTiles(SLIDING_START)).toBe(false);
    expect(optimalMoveCount(SLIDING_START, SLIDING_SIZE)).toBe(12);
    expect(SLIDING_MAX_MOVES).toBeGreaterThanOrEqual(3 * 12);
  });

  it('moves only tiles next to the gap', () => {
    const solved = solvedTiles(3);
    expect(moveTile(solved, 3, 0)).toBe(solved);
    expect(moveTile(solved, 3, 7)[8]).toBe(8);
  });
});

describe('word guess', () => {
  it('scores repeated letters correctly', () => {
    expect(scoreWord('KERZE', 'KERZE')).toEqual(['correct', 'correct', 'correct', 'correct', 'correct']);
    expect(scoreWord('KERZE', 'EEEEE')).toEqual(['absent', 'correct', 'absent', 'absent', 'correct']);
    expect(scoreWord('KERZE', 'ZEBRA')).toEqual(['present', 'correct', 'absent', 'present', 'absent']);
    expect(isWordValid('stern', 5)).toBe(true);
    expect(isWordValid('stärn', 5)).toBe(false);
    expect(keyboardHints('KERZE', ['ZEBRA']).get('E')).toBe('correct');
  });
});

describe('tic-tac-toe', () => {
  it('blocks an immediate threat and takes a win', () => {
    const threat: Board = ['player', 'player', null, null, 'elf', null, null, null, null];
    expect(bestElfMove(threat)).toBe(2);
    const win: Board = ['elf', 'elf', null, 'player', 'player', null, 'player', null, null];
    expect(bestElfMove(win)).toBe(2);
  });

  it('never loses against any sequence of player moves', () => {
    function explore(board: Board): void {
      const outcome = outcomeOf(board);
      if (outcome !== null) {
        expect(outcome).not.toBe('player');
        return;
      }
      board.forEach((cell, index) => {
        if (cell !== null) return;
        const afterPlayer = place(board, index, 'player');
        if (outcomeOf(afterPlayer) !== null) {
          expect(outcomeOf(afterPlayer)).not.toBe('player');
          return;
        }
        explore(place(afterPlayer, bestElfMove(afterPlayer), 'elf'));
      });
    }
    explore(emptyBoard());
  });
});

describe('nim', () => {
  it('plays the winning strategy', () => {
    expect(optimalTake(15, 3)).toBe(2);
    expect(optimalTake(13, 3)).toBe(1);
    expect(isWinningPosition(15, 3)).toBe(true);
    expect(isWinningPosition(13, 3)).toBe(false);
    expect(isValidTake(2, 3, 3)).toBe(false);
  });

  it('lets the player win the door 12 level when she starts', () => {
    expect(isWinningPosition(NIM_START, NIM_MAX_TAKE)).toBe(true);
  });
});

describe('hanoi', () => {
  it('forbids large on small and can be solved in the minimum', () => {
    let towers = createTowers(2);
    expect(canMoveDisc(moveDisc(towers, 0, 2), 0, 2)).toBe(false);
    towers = moveDisc(moveDisc(moveDisc(towers, 0, 1), 0, 2), 1, 2);
    expect(isHanoiSolved(towers, 2)).toBe(true);
    expect(minimumMoves(4)).toBe(15);
    expect(minimumMoves(HANOI_DISCS)).toBeLessThanOrEqual(HANOI_MAX_MOVES);
  });
});

describe('sokoban', () => {
  it('ships a solvable level', () => {
    const { level, state } = parseLevel(SOKOBAN_LEVEL);
    expect(state.boxes.size).toBe(level.targets.size);
    expect(isSokobanSolved(level, state)).toBe(false);
    expect(isSolvable(level, state)).toBe(true);
  });

  it('allows about twice the shortest solution', () => {
    const { level, state } = parseLevel(SOKOBAN_LEVEL);
    expect(shortestSolutionLength(level, state)).toBe(17);
    expect(SOKOBAN_MAX_STEPS).toBeGreaterThanOrEqual(2 * 17);
  });

  it('pushes boxes but not into walls or other boxes', () => {
    const { level, state } = parseLevel(['#####', '#@$.#', '#####']);
    const pushed = move(level, state, 'right');
    expect(isSokobanSolved(level, pushed)).toBe(true);
    expect(move(level, pushed, 'right')).toBe(pushed);
  });
});

describe('cave hats', () => {
  it('knows the only safe gaps', () => {
    expect(safeGaps([])).toEqual([0]);
    expect(safeGaps(['black', 'black'])).toEqual([0, 2]);
    expect(safeGaps(['black', 'black', 'white'])).toEqual([2]);
    expect(safeGaps(['black', 'white', 'black'])).toEqual([]);
  });

  it('keeps every line grouped when the strategy is followed', () => {
    const hats = createHats(CAVE_ELVES, CAVE_MIN_PER_COLOR, createRandom(4));
    const line = hats.reduce<typeof hats>((current, hat) => insertAt(current, safeGaps(current)[0] ?? 0, hat), []);
    expect(isGrouped(line)).toBe(true);
  });

  it('always deals a healthy mix of 8 to 12 caps per colour', () => {
    for (let seed = 1; seed <= 200; seed += 1) {
      const hats = createHats(CAVE_ELVES, CAVE_MIN_PER_COLOR, createRandom(seed));
      const black = hats.filter((hat) => hat === 'black').length;
      expect(hats).toHaveLength(20);
      expect(black).toBeGreaterThanOrEqual(8);
      expect(black).toBeLessThanOrEqual(12);
    }
  });
});

describe('ball sort', () => {
  it('allows exactly the minimum number of swaps', () => {
    expect(countInversions([3, 1, 2])).toBe(2);
    expect(BALL_SORT_MAX_SWAPS).toBe(countInversions(BALL_SORT_START));
    let balls = [...BALL_SORT_START];
    let swaps = 0;
    for (let pass = 0; pass < balls.length; pass += 1) {
      for (let index = 0; index < balls.length - 1; index += 1) {
        if ((balls[index] ?? 0) > (balls[index + 1] ?? 0)) {
          balls = swapNeighbours(balls, index);
          swaps += 1;
        }
      }
    }
    expect(isAscending(balls)).toBe(true);
    expect(swaps).toBe(BALL_SORT_MAX_SWAPS);
  });
});

describe('caesar wheel', () => {
  it('decodes with the right shift', () => {
    expect(caesarShift(CAESAR_CIPHERTEXT, -CAESAR_KEY)).toBe(CAESAR_PLAINTEXT);
    expect(CAESAR_CIPHERTEXT).not.toBe(CAESAR_PLAINTEXT);
  });

  it('can be solved in the allowed turns, but only in the right direction', () => {
    expect(CAESAR_KEY).toBeLessThanOrEqual(CAESAR_MAX_TURNS);
    expect(26 - CAESAR_KEY).toBeGreaterThan(CAESAR_MAX_TURNS);
  });
});

describe('takuzu', () => {
  it('has a valid solution that is the only one', () => {
    expect(isTakuzuSolved(parseTakuzu(TAKUZU_SOLUTION), TAKUZU_SIZE)).toBe(true);
    expect(countTakuzuSolutions(parseTakuzu(TAKUZU_PUZZLE), TAKUZU_SIZE)).toBe(1);
    const givens = parseTakuzu(TAKUZU_PUZZLE);
    const solution = parseTakuzu(TAKUZU_SOLUTION);
    givens.forEach((cell, index) => {
      if (cell !== null) expect(cell).toBe(solution[index]);
    });
  });

  it('marks exactly the rows and columns that break a rule', () => {
    const solution = parseTakuzu(TAKUZU_SOLUTION);
    expect(faultyLines(solution, TAKUZU_SIZE)).toEqual({ rows: [], columns: [] });
    const broken = [...solution];
    broken[0] = broken[0] === 0 ? 1 : 0;
    const faults = faultyLines(broken, TAKUZU_SIZE);
    expect(faults.rows).toContain(0);
    expect(faults.columns).toContain(0);
    expect(faultyLines(parseTakuzu(TAKUZU_PUZZLE), TAKUZU_SIZE)).toEqual({ rows: [], columns: [] });
  });
});

describe('circuit', () => {
  it('has exactly one switch setting that lights every lamp', () => {
    const found = solutions(
      CIRCUIT_LEVEL.lamps.map((lamp) => lamp.expression),
      CIRCUIT_LEVEL.switches,
    );
    expect(found).toEqual([{ A: true, B: false, C: true, D: true, E: true, F: false }]);
    expect(CIRCUIT_LEVEL.switches).toHaveLength(6);
    expect(CIRCUIT_LEVEL.lamps).toHaveLength(4);
  });

  it('evaluates and describes expressions', () => {
    const expression = or(and(sw('A'), not(sw('B'))), sw('C'));
    expect(evaluate(expression, { A: true, B: false, C: false })).toBe(true);
    expect(describeExpression(expression)).toBe('(A UND NICHT B) ODER C');
  });
});

describe('mini nonogram', () => {
  it('has a unique solution', () => {
    expect(countSolutions(cluesOf(gridFromPattern(MINI_NONOGRAM_LEVEL.pattern)))).toBe(1);
    expect(countSolutions(cluesOf(gridFromPattern(TREE_NONOGRAM_LEVEL.pattern)))).toBe(1);
  });
});

describe('jugs', () => {
  it('pours correctly and can reach 4 litres', () => {
    const capacities = { small: 3, large: 5 };
    expect(applyJugAction({ small: 3, large: 4 }, capacities, 'pourSmallToLarge')).toEqual({ small: 2, large: 5 });
    expect(reachesTarget({ small: 0, large: 4 }, 4)).toBe(true);
    expect(minimumJugActions(capacities, 4)).toBe(6);
  });

  it('allows both ways to 4 litres within the step limit', () => {
    expect(minimumJugActions(JUGS_CAPACITIES, JUGS_TARGET)).toBe(6);
    // The second way starts by filling the small jug and needs 8 steps.
    let jugs = { small: 0, large: 0 };
    for (const action of ['fillSmall', 'pourSmallToLarge', 'fillSmall', 'pourSmallToLarge', 'emptyLarge', 'pourSmallToLarge', 'fillSmall', 'pourSmallToLarge'] as const) {
      jugs = applyJugAction(jugs, JUGS_CAPACITIES, action);
    }
    expect(reachesTarget(jugs, JUGS_TARGET)).toBe(true);
    expect(JUGS_MAX_STEPS).toBe(8);
  });
});

describe('queens', () => {
  it('ships a uniquely solvable level with distinct colours', () => {
    expect(countQueensSolutions(QUEENS_LEVEL)).toBe(1);
    expect(new Set(QUEENS_COLORS.map((color) => color.fill)).size).toBe(QUEENS_LEVEL.size);
  });

  it('accepts the solution and explains violations', () => {
    const solution = [6, 0, 8, 1, 3, 5, 2, 7, 4];
    const cells: QueensCell[] = Array(81).fill('empty');
    solution.forEach((column, row) => {
      cells[row * 9 + column] = 'crown';
    });
    expect(checkQueens(cells, QUEENS_LEVEL)).toEqual({ ok: true });
    expect(checkQueens(Array(81).fill('empty'), QUEENS_LEVEL)).toEqual({ ok: false, reason: 'count' });
  });

  it('implements the validated controls', () => {
    expect(singleTap('empty')).toBe('mark');
    expect(singleTap('mark')).toBe('empty');
    expect(singleTap('crown')).toBe('empty');
    expect(doubleTap('empty')).toBe('crown');
    expect(doubleTap('mark')).toBe('crown');
    expect(doubleTap('crown')).toBe('empty');
    expect(swipeMark('empty')).toBe('mark');
    expect(swipeMark('mark')).toBe('mark');
    expect(swipeMark('crown')).toBe('crown');
  });
});

describe('bridge', () => {
  it('can be solved in exactly the limit', () => {
    let state = createBridge(4);
    for (const walkers of [[0, 1], [0], [2, 3], [1], [0, 1]]) {
      expect(canCross(state, walkers)).toBe(true);
      state = cross(state, walkers, BRIDGE_TIMES);
    }
    expect(everyoneAcross(state)).toBe(true);
    expect(state.elapsed).toBe(BRIDGE_LIMIT);
    expect(fastestCrossing(BRIDGE_TIMES)).toBe(BRIDGE_LIMIT);
  });

  it('only lets walkers on the lantern side cross, at most two', () => {
    const state = createBridge(4);
    expect(canCross(state, [0, 1, 2])).toBe(false);
    expect(canCross(cross(state, [0], BRIDGE_TIMES), [1])).toBe(false);
  });
});

describe('star flash', () => {
  it('places all stars without overlap', () => {
    const stars = placeStars(13, createRandom(3));
    expect(stars).toHaveLength(13);
    stars.forEach((a, i) =>
      stars.forEach((b, j) => {
        if (i !== j) expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(0.16);
      }),
    );
  });
});

describe('door 4 tree nonogram', () => {
  it('has a single number as clue in every row and column (practice for door 24)', () => {
    const clues = cluesOf(gridFromPattern(TREE_NONOGRAM_LEVEL.pattern));
    [...clues.rows, ...clues.columns].forEach((clue) => expect(clue).toHaveLength(1));
  });
});

describe('song glockenspiel', () => {
  it('plays the first line of "Morgen kommt der Weihnachtsmann" in 10 rounds with 3 mistakes allowed', () => {
    expect(totalRounds(SONG_SIMON_CONFIG)).toBe(10);
    expect(SONG_SIMON_CONFIG.maxMistakes).toBe(3);
    const sequence = createSequence(SONG_SIMON_CONFIG, createRandom(1), MORGEN_KOMMT_SONG);
    expect(sequence).toEqual([0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0]);
    expect(Math.max(...sequence)).toBeLessThan(SONG_SIMON_CONFIG.buttonCount);
  });
});

describe('mirror beam', () => {
  it('turns the light like a mirror does', () => {
    expect(reflect('east', '/')).toBe('north');
    expect(reflect('east', '\\')).toBe('south');
    expect(reflect('north', '\\')).toBe('west');
  });

  it('starts unsolved, needs at least 5 flips and leaves 2 flips to spare', () => {
    const { board, entryRow, maxFlips } = MIRROR_BEAM_LEVEL;
    expect(traceBeam(board, entryRow).reachedStar).toBe(false);
    const minimum = minimumFlips(board, entryRow);
    expect(minimum).not.toBeNull();
    expect(minimum).toBeGreaterThanOrEqual(5);
    expect(maxFlips).toBe((minimum ?? 0) + 2);
  });

  it('stops at presents', () => {
    const result = traceBeam(['.#*'], 0);
    expect(result.reachedStar).toBe(false);
    expect(result.stoppedBefore).toEqual({ row: 0, column: 1 });
    expect(flipMirrorAt(['/'], { row: 0, column: 0 })).toEqual(['\\']);
  });
});

describe('zoom out', () => {
  it('shows different pictures, each with its answer among distinct options', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const rounds = planRounds(ART_NAMES, ZOOM_OUT_LEVEL, createRandom(seed));
      expect(rounds).toHaveLength(ZOOM_OUT_LEVEL.rounds);
      expect(new Set(rounds.map((round) => round.art)).size).toBe(rounds.length);
      rounds.forEach((round) => {
        expect(round.options).toContain(round.art);
        expect(new Set(round.options).size).toBe(ZOOM_OUT_LEVEL.optionsPerRound);
      });
    }
  });
});

describe('sound story', () => {
  it('tells stories of distinct noises and checks the order', () => {
    const stories = planStories(STORY_SOUND_NAMES, SOUND_STORY_LEVEL, createRandom(3));
    expect(stories.map((story) => story.length)).toEqual([...SOUND_STORY_LEVEL.roundLengths]);
    stories.forEach((story) => expect(new Set(story).size).toBe(story.length));
    expect(checkTaps(['a', 'b'], ['a'])).toBe('continue');
    expect(checkTaps(['a', 'b'], ['a', 'b'])).toBe('roundComplete');
    expect(checkTaps(['a', 'b'], ['b'])).toBe('mistake');
  });
});

describe('door 8 star counting', () => {
  it('always places 15 stars without overlap and lets the counts rise after an easy first round', () => {
    for (let seed = 1; seed <= 50; seed += 1) {
      expect(placeStars(STAR_FLASH_LEVEL.laterRounds.max, createRandom(seed), STAR_FLASH_LEVEL.minDistance)).toHaveLength(15);
      const counts = planStarCounts(6, STAR_FLASH_LEVEL.firstRound, STAR_FLASH_LEVEL.laterRounds, createRandom(seed));
      expect(counts[0]).toBeLessThanOrEqual(8);
      counts.slice(1).forEach((count, index) => {
        expect(count).toBeGreaterThanOrEqual(10);
        expect(count).toBeLessThanOrEqual(15);
        expect(count).toBeGreaterThanOrEqual(index === 0 ? 10 : (counts[index] ?? 0));
      });
    }
  });
});

describe('match 3', () => {
  const boardOf = (rows: string[]): Match3Board => ({
    size: rows.length,
    kinds: 5,
    cells: rows.join('').split('').map((kind, index) => ({ id: index + 1000, kind: Number(kind) })),
  });

  it('finds lines of three or more in rows and columns', () => {
    const board = boardOf(['000', '123', '143']);
    expect(findMatches(board)).toEqual([0, 1, 2]);
    expect(findMatches(boardOf(['012', '023', '014']))).toEqual([0, 3, 6]);
  });

  it('only allows swaps that make a line, and lets pieces fall', () => {
    const board = boardOf(['010', '102', '343']);
    expect(isValidSwap(board, 0, 1)).toBe(false);
    expect(isValidSwap(board, 0, 3)).toBe(false);
    expect(isValidSwap(board, 1, 4)).toBe(true);
    expect(isValidSwap(boardOf(['010', '102', '034']), 3, 4)).toBe(true);
    const fallen = collapse(boardOf(['123', '000', '412']), [3, 4, 5], createRandom(1));
    expect(fallen.board.cells.slice(3).map((piece) => piece.kind)).toEqual([1, 2, 3, 4, 1, 2]);
    expect(fallen.drops).toHaveLength(3);
  });

  it('starts without lines but with a move, and the level is reachable for a greedy player', () => {
    let reached = 0;
    for (let seed = 1; seed <= 40; seed += 1) {
      const random = createRandom(seed);
      let board = createBoard(MATCH3_LEVEL.size, MATCH3_LEVEL.kinds, random);
      expect(findMatches(board)).toEqual([]);
      expect(hasValidMove(board)).toBe(true);
      let stars = 0;
      for (let move = 0; move < MATCH3_LEVEL.maxMoves; move += 1) {
        let best: { a: number; b: number; score: number } | null = null;
        for (let a = 0; a < board.cells.length; a += 1) {
          for (const b of [a + 1, a + MATCH3_LEVEL.size]) {
            const rightEdge = b === a + 1 && a % MATCH3_LEVEL.size === MATCH3_LEVEL.size - 1;
            if (b >= board.cells.length || rightEdge || !isValidSwap(board, a, b)) {
              continue;
            }
            const swapped = swap(board, a, b);
            const score = collected(resolveCascade(swapped, createRandom(seed * 100 + move)), swapped, MATCH3_LEVEL.targetKind);
            if (!best || score > best.score) {
              best = { a, b, score };
            }
          }
        }
        if (!best) {
          board = createBoard(MATCH3_LEVEL.size, MATCH3_LEVEL.kinds, random);
          continue;
        }
        const swapped = swap(board, best.a, best.b);
        const steps = resolveCascade(swapped, random);
        stars += collected(steps, swapped, MATCH3_LEVEL.targetKind);
        board = steps[steps.length - 1]?.board ?? swapped;
        if (!hasValidMove(board)) {
          board = createBoard(MATCH3_LEVEL.size, MATCH3_LEVEL.kinds, random);
        }
      }
      if (stars >= MATCH3_LEVEL.target) {
        reached += 1;
      }
    }
    expect(reached / 40).toBeGreaterThanOrEqual(0.85);
  });
});

describe('paper snowflake', () => {
  it('mirrors the cuts across both folds', () => {
    expect(unfold(['#.', '..'])).toEqual(['#..#', '....', '....', '#..#']);
  });

  it('always offers four different patterns with the right one among them', () => {
    PAPER_SNOWFLAKE_QUARTERS.forEach((quarter, index) => {
      const round = createRound(quarter, createRandom(index + 1));
      expect(new Set(round.options.map((option) => option.join('/'))).size).toBe(4);
      expect(round.options[round.correct]).toEqual(unfold(quarter));
    });
  });
});

describe('snowball', () => {
  it('lets the ball through every gate when steered straight to the middle of the next one', () => {
    let state = startState();
    for (let frame = 0; frame < 2000 && state.status === 'rolling'; frame += 1) {
      const next = SNOWBALL_COURSE.gates[state.passed];
      state = step(SNOWBALL_COURSE, state, next?.center ?? 0.5, 1 / 60);
    }
    expect(state.status).toBe('finished');
  });

  it('keeps every gate wider than the ball, with room to spare', () => {
    SNOWBALL_COURSE.gates.forEach((gate) => {
      expect(fitsThrough(gate, gate.center, radiusAt(SNOWBALL_COURSE, gate.at) + 0.04)).toBe(true);
    });
  });

  it('stops at a gate the ball does not fit through', () => {
    let state = startState();
    for (let frame = 0; frame < 600 && state.status === 'rolling'; frame += 1) {
      state = step(SNOWBALL_COURSE, state, 0, 1 / 60);
    }
    expect(state.status).toBe('missed');
  });
});

describe('tree decorating', () => {
  it('has exactly 3 broken rules on every tree, a star on top and rows growing by one', () => {
    TREE_DECOR_TREES.forEach((tree) => {
      expect(findMistakes(tree)).toHaveLength(TREE_DECOR_MISTAKES_PER_TREE);
      expect(tree[0]).toBe('*');
      tree.forEach((row, index) => expect(row).toHaveLength(index + 1));
    });
  });
});

describe('reindeer path', () => {
  // A full path the level was built from; any other valid path is fine as well.
  const SOLUTION: [number, number][] = [
    [2, 3], [3, 3], [3, 2], [2, 2], [2, 1], [2, 0], [3, 0], [3, 1], [4, 1], [4, 0], [5, 0], [5, 1],
    [5, 2], [4, 2], [4, 3], [5, 3], [5, 4], [5, 5], [4, 5], [4, 4], [3, 4], [3, 5], [2, 5], [2, 4],
    [1, 4], [1, 5], [0, 5], [0, 4], [0, 3], [1, 3], [1, 2], [0, 2], [0, 1], [0, 0], [1, 0], [1, 1],
  ];

  it('can be drawn completely along the reference path', () => {
    const path: PathCell[] = [];
    SOLUTION.forEach(([row, column]) => {
      expect(canExtend(REINDEER_PATH_LEVEL, path, { row, column })).toBe(true);
      path.push({ row, column });
    });
    expect(isComplete(REINDEER_PATH_LEVEL, path)).toBe(true);
  });

  it('refuses to skip a number or to start elsewhere', () => {
    expect(canExtend(REINDEER_PATH_LEVEL, [], { row: 0, column: 0 })).toBe(false);
    // From 1 straight to the field of number 3 is not allowed.
    expect(canExtend(REINDEER_PATH_LEVEL, [{ row: 4, column: 2 }], { row: 5, column: 2 })).toBe(false);
  });
});

describe('pipes', () => {
  it('starts dry, needs at least 14 turns and allows 4 more', () => {
    expect(traceFlow(PIPES_LEVEL, PIPES_LEVEL.pipes).reachesCup).toBe(false);
    const minimum = minimumTurns(PIPES_LEVEL, PIPES_LEVEL.pipes);
    expect(minimum).toBe(14);
    expect(PIPES_LEVEL.maxTurns).toBe((minimum ?? 0) + 4);
  });
});

describe('run length coding', () => {
  it('counts runs starting with white', () => {
    expect(encodeRow('.##...#.')).toEqual([1, 2, 3, 1, 1]);
    expect(encodeRow('##..')).toEqual([0, 2, 2]);
    expect(encodeRow('........')).toEqual([8]);
  });
});

describe('ice slide', () => {
  it('needs at least 9 pushes and allows 12', () => {
    expect(minimumIcePushes(ICE_SLIDE_MAP)).toBe(9);
    expect(ICE_SLIDE_MAX_MOVES).toBe(12);
  });

  it('slides until a rock or the edge', () => {
    expect(slide(ICE_SLIDE_MAP, find(ICE_SLIDE_MAP, 'S'), 'up')).toEqual({ row: 5, column: 0 });
  });
});

describe('knight tour', () => {
  it('has a complete tour from the start field', () => {
    const tour = findTour(KNIGHT_TOUR_LEVEL.size, KNIGHT_TOUR_LEVEL.start);
    expect(tour).toHaveLength(KNIGHT_TOUR_LEVEL.size ** 2);
    tour?.slice(1).forEach((square, index) => expect(isKnightJump(tour[index] ?? square, square)).toBe(true));
  });
});

describe('christmas mystery', () => {
  it('has exactly one suspect who fits "exactly one lies"', () => {
    expect(possibleThieves(MYSTERY_CASE)).toEqual([4]);
    // Every other suspect would need at least two lies, so no column is a close call.
    const table = truthTable(MYSTERY_CASE);
    const liesPerSuspect = MYSTERY_CASE.suspects.map((_, thief) => table.filter((row) => !row[thief]).length);
    expect(liesPerSuspect).toEqual([2, 2, 3, 3, 1]);
  });

  it('counts empty and wrong cells and reads statements naturally', () => {
    const table = truthTable(MYSTERY_CASE);
    const correct: CellEntry[][] = table.map((row) => row.map((value) => (value ? 'true' : 'false')));
    expect(wrongCells(MYSTERY_CASE, correct)).toBe(0);
    const oneWrong = correct.map((row) => [...row]);
    const firstRow = oneWrong[0];
    if (firstRow) {
      firstRow[0] = firstRow[0] === 'true' ? 'false' : 'true';
    }
    expect(wrongCells(MYSTERY_CASE, oneWrong)).toBe(1);
    expect(statementText(MYSTERY_CASE, 2)).toBe('„Mia war es nicht.“');
    expect(statementText(MYSTERY_CASE, 1)).toBe('„Hanne lügt.“');
  });
});

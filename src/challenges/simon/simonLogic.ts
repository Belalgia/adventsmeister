import { randomInt, type RandomSource } from '../../core/random.ts';

export type SimonInputResult = 'continue' | 'roundComplete' | 'gameComplete' | 'mistake';

export interface SimonConfig {
  buttonCount: number;
  startLength: number;
  finalLength: number;
  /** Mistakes the player may make; after a mistake the round is played again. Default 0. */
  maxMistakes?: number;
}

/**
 * A real song instead of a random sequence: the bells are tuned to its notes,
 * and every round plays a little more of the melody.
 */
export interface SimonSong {
  /** Frequency of each bell, lowest first. */
  bellFrequencies: readonly number[];
  /** The melody as bell indexes. */
  melody: readonly number[];
}

export function createSequence(config: SimonConfig, random: RandomSource, song?: SimonSong): number[] {
  if (song) {
    return song.melody.slice(0, config.finalLength);
  }
  return Array.from({ length: config.finalLength }, () => randomInt(random, 0, config.buttonCount - 1));
}

/** Length of the sequence the player has to repeat in the given round (0-based). */
export function roundLength(config: SimonConfig, round: number): number {
  return config.startLength + round;
}

export function totalRounds(config: SimonConfig): number {
  return config.finalLength - config.startLength + 1;
}

/**
 * Evaluates the player's input so far for the current round.
 * `inputs` contains all buttons pressed in this round, the last one being the newest.
 */
export function evaluateInput(
  sequence: readonly number[],
  config: SimonConfig,
  round: number,
  inputs: readonly number[],
): SimonInputResult {
  const lastIndex = inputs.length - 1;
  if (inputs[lastIndex] !== sequence[lastIndex]) {
    return 'mistake';
  }
  if (inputs.length < roundLength(config, round)) {
    return 'continue';
  }
  return round + 1 >= totalRounds(config) ? 'gameComplete' : 'roundComplete';
}

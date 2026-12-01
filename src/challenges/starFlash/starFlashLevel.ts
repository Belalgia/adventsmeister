/**
 * Door 8: 6 rounds, 2 wrong counts allowed (the round is played again with a new sky).
 * The first round is an easy one to get the idea; after that 10 to 15 stars, rising from round to round.
 */
export const STAR_FLASH_LEVEL = {
  rounds: 6,
  firstRound: { min: 5, max: 8 },
  laterRounds: { min: 10, max: 15 },
  maxMistakes: 2,
  /** How long the stars shine. Long enough to count in small groups, too short to count one by one. */
  flashMs: 2_600,
  /** Smallest distance between two stars (field = 1 × 1), so none overlap even with 15. */
  minDistance: 0.15,
} as const;

/** Door 8: 6 rounds of 10 to 15 stars, 2 wrong counts allowed (the round is played again). */
export const STAR_FLASH_LEVEL = {
  rounds: 6,
  minStars: 10,
  maxStars: 15,
  maxMistakes: 2,
  /** How long the stars shine. Long enough to count in small groups, too short to count one by one. */
  flashMs: 2_600,
  /** Smallest distance between two stars (field = 1 × 1), so none overlap even with 15. */
  minDistance: 0.15,
} as const;

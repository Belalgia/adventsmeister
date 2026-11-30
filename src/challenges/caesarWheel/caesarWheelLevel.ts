import { caesarShift } from '../../core/cipher/caesar.ts';

export const CAESAR_PLAINTEXT = 'FROHE WEIHNACHTEN';
export const CAESAR_KEY = 7;
export const CAESAR_CIPHERTEXT = caesarShift(CAESAR_PLAINTEXT, CAESAR_KEY);

/**
 * Turns allowed. The key 7 needs 7 turns to the right (19 to the left), so the player has to
 * think about the direction instead of turning blindly.
 */
export const CAESAR_MAX_TURNS = 10;

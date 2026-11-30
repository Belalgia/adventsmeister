import { caesarShift } from '../../core/cipher/caesar.ts';

export const CAESAR_PLAINTEXT = 'FROHE WEIHNACHTEN';
export const CAESAR_KEY = 7;
export const CAESAR_CIPHERTEXT = caesarShift(CAESAR_PLAINTEXT, CAESAR_KEY);

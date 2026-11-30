import { shuffle, type RandomSource } from '../../core/random.ts';

export interface MemoryCard {
  id: number;
  motif: string;
  matched: boolean;
}

export interface MemoryState {
  cards: MemoryCard[];
  /** Indices of currently face-up, unmatched cards (0–2). */
  open: number[];
  moves: number;
}

export function createMemoryGame(motifs: readonly string[], random: RandomSource): MemoryState {
  const pairs = motifs.flatMap((motif) => [motif, motif]);
  const cards = shuffle(pairs, random).map((motif, id) => ({ id, motif, matched: false }));
  return { cards, open: [], moves: 0 };
}

/** Whether a tap on this card is allowed right now. */
export function canFlip(state: MemoryState, index: number): boolean {
  const card = state.cards[index];
  return card !== undefined && !card.matched && !state.open.includes(index) && state.open.length < 2;
}

export function flipCard(state: MemoryState, index: number): MemoryState {
  if (!canFlip(state, index)) {
    return state;
  }
  const open = [...state.open, index];
  if (open.length < 2) {
    return { ...state, open };
  }
  const [first, second] = open as [number, number];
  const isPair = state.cards[first]?.motif === state.cards[second]?.motif;
  const cards = isPair
    ? state.cards.map((card, cardIndex) =>
        cardIndex === first || cardIndex === second ? { ...card, matched: true } : card,
      )
    : state.cards;
  return { cards, open: isPair ? [] : open, moves: state.moves + 1 };
}

/** Turns a non-matching pair face down again. */
export function closeOpenCards(state: MemoryState): MemoryState {
  return { ...state, open: [] };
}

export function isMemoryComplete(state: MemoryState): boolean {
  return state.cards.every((card) => card.matched);
}

/** Number of turns in which two different motifs were turned over. */
export function countMismatches(state: MemoryState): number {
  const pairsFound = state.cards.filter((card) => card.matched).length / 2;
  return state.moves - pairsFound;
}

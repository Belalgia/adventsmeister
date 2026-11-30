import { useEffect, useState } from 'react';
import { createRandom, seedFromClock } from '../../core/random.ts';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './memory.css';
import { closeOpenCards, createMemoryGame, flipCard, isMemoryComplete } from './memoryLogic.ts';

const MOTIFS = ['🎄', '⭐', '🔔', '🎁', '⛄', '🕯️'];
const MISMATCH_DELAY_MS = 900;

export function MemoryChallenge({ onSolved }: ChallengeProps) {
  const [state, setState] = useState(() => createMemoryGame(MOTIFS, createRandom(seedFromClock())));

  useEffect(() => {
    if (state.open.length !== 2) {
      return undefined;
    }
    const timer = window.setTimeout(() => setState(closeOpenCards), MISMATCH_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [state.open]);

  useEffect(() => {
    if (isMemoryComplete(state)) {
      onSolved();
    }
  }, [state, onSolved]);

  function handleFlip(index: number) {
    playSound('tap');
    setState((current) => flipCard(current, index));
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>Züge: {state.moves}</span>
        <span>Paare: {state.cards.filter((card) => card.matched).length / 2} / {MOTIFS.length}</span>
      </div>
      <div className="memory-grid challenge-board">
        {state.cards.map((card, index) => {
          const faceUp = card.matched || state.open.includes(index);
          return (
            <button
              key={card.id}
              type="button"
              className={`memory-card ${faceUp ? 'memory-card--up' : ''} ${card.matched ? 'memory-card--matched' : ''}`}
              onClick={() => handleFlip(index)}
              aria-label={faceUp ? card.motif : 'Verdeckte Karte'}
            >
              <span className="memory-card__face">{faceUp ? card.motif : '★'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

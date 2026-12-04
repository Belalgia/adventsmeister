import { useState, type MouseEvent } from 'react';
import type { DoorVisualState } from '../../core/calendar/doorRules.ts';
import { doorColor } from '../../content/calendarLayout.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { StarIcon } from '../../ui/icons.tsx';
import { Padlock } from '../../ui/Padlock.tsx';
import './DoorTile.css';

interface DoorTileProps {
  number: number;
  state: DoorVisualState;
  /** After the last door: every door stands wide open, warm light shines out. */
  opened?: boolean;
  onOpen: (number: number, rect: DOMRect) => void;
}

const STATE_LABEL: Record<DoorVisualState, string> = {
  solved: 'gelöst',
  today: 'heute',
  open: 'offen',
  locked: 'noch verschlossen',
};

export function DoorTile({ number, state, opened = false, onOpen }: DoorTileProps) {
  const [wiggle, setWiggle] = useState(0);
  const color = doorColor(number);
  const lockColor = color === 'cream' ? 'var(--color-rust)' : 'var(--color-gold)';

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (state === 'locked') {
      playSound('lockedRattle');
      setWiggle((count) => count + 1);
      return;
    }
    onOpen(number, event.currentTarget.getBoundingClientRect());
  }

  if (opened && state !== 'locked') {
    return (
      <button
        type="button"
        className="door-tile door-tile--opened"
        onClick={handleClick}
        aria-label={`Tür ${number}, ${STATE_LABEL[state]}`}
      >
        <span className="door-tile__number door-tile__number--inside serif">{number}</span>
        {/* The door leaf, swung open towards the viewer on its left hinge. */}
        <span className={`door-tile__leaf door-tile__leaf--${state === 'solved' ? 'solved' : color}`} aria-hidden="true">
          {state === 'solved' ? <StarIcon size={18} color="var(--color-star)" /> : null}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`door-tile door-tile--${color} door-tile--${state}`}
      onClick={handleClick}
      aria-label={`Tür ${number}, ${STATE_LABEL[state]}`}
    >
      {state === 'today' ? <span className="door-tile__glow" aria-hidden="true" /> : null}
      <span className={`door-tile__number serif ${state === 'open' || state === 'today' ? 'door-tile__number--large' : ''}`}>
        {number}
      </span>
      {state === 'locked' ? <Padlock size={24} color={lockColor} wiggleKey={wiggle} /> : null}
      {state === 'solved' ? <StarIcon size={26} color="var(--color-star)" /> : null}
    </button>
  );
}

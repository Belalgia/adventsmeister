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
  /** After the last door every door stands open: the same door, swung open on its hinge. */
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

  const label = `Tür ${number}, ${STATE_LABEL[state]}`;
  const face = (
    <>
      {state === 'today' ? <span className="door-tile__glow" aria-hidden="true" /> : null}
      <span className={`door-tile__number serif ${state === 'open' || state === 'today' ? 'door-tile__number--large' : ''}`}>
        {number}
      </span>
      {state === 'locked' ? <Padlock size={24} color={lockColor} wiggleKey={wiggle} /> : null}
      {state === 'solved' ? <StarIcon size={26} color="var(--color-star)" /> : null}
    </>
  );

  if (opened && state !== 'locked') {
    // The very same door, only swung open on its left hinge: a dark opening shows behind it.
    return (
      <button type="button" className="door-frame" onClick={handleClick} aria-label={label}>
        <span className={`door-tile door-tile--${color} door-tile--${state} door-tile--ajar`}>{face}</span>
      </button>
    );
  }

  return (
    <button type="button" className={`door-tile door-tile--${color} door-tile--${state}`} onClick={handleClick} aria-label={label}>
      {face}
    </button>
  );
}

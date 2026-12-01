import { useState } from 'react';
import { lampValue } from '../../../core/binary/binary.ts';
import type { LampsEntryKey } from '../../../domain/types.ts';
import { playSound } from '../../../services/sound/soundService.ts';
import { Button } from '../../../ui/Button.tsx';
import { LampRow } from '../../../ui/LampRow.tsx';
import type { EntryKeyCallbacks } from './entryKeyProps.ts';

export function LampsKey({ entryKey, onCorrect, onWrong, locked }: EntryKeyCallbacks & { entryKey: LampsEntryKey }) {
  const [lamps, setLamps] = useState<boolean[]>(() => entryKey.placeValues.map(() => false));

  function toggle(index: number) {
    playSound('tap');
    setLamps((current) => current.map((on, lampIndex) => (lampIndex === index ? !on : on)));
  }

  function submit() {
    if (locked) {
      return;
    }
    if (lampValue(lamps, entryKey.placeValues) === entryKey.target) {
      onCorrect();
    } else {
      onWrong();
    }
  }

  return (
    <div className="entry-key__form">
      <div className="entry-key__lamps">
        <LampRow placeValues={entryKey.placeValues} hideValues={entryKey.hideValues} lampsOn={lamps} onToggle={toggle} disabled={locked} />
      </div>
      <Button fullWidth onClick={submit} disabled={locked}>
        Aufschließen
      </Button>
    </div>
  );
}

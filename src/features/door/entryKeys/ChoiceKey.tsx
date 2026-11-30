import { useState } from 'react';
import type { ChoiceEntryKey } from '../../../domain/types.ts';
import type { EntryKeyCallbacks } from './entryKeyProps.ts';

export function ChoiceKey({ entryKey, onCorrect, onWrong, locked }: EntryKeyCallbacks & { entryKey: ChoiceEntryKey }) {
  const [wrongOption, setWrongOption] = useState<string | null>(null);

  function choose(option: string) {
    if (locked) {
      return;
    }
    if (option === entryKey.correctOption) {
      onCorrect();
    } else {
      setWrongOption(option);
      onWrong();
    }
  }

  return (
    <div className="entry-key__choices">
      {entryKey.options.map((option) => (
        <button
          key={option}
          type="button"
          className={`entry-key__choice ${wrongOption === option ? 'entry-key__choice--wrong' : ''}`}
          onClick={() => choose(option)}
          disabled={locked}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

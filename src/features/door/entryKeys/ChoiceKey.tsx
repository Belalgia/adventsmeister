import { useState } from 'react';
import type { ChoiceEntryKey } from '../../../domain/types.ts';
import type { EntryKeyCallbacks } from './entryKeyProps.ts';
import { KeyArtView } from './KeyArtView.tsx';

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
      {entryKey.options.map((option, index) => {
        const art = entryKey.optionArt?.[index];
        return (
          <button
            key={option}
            type="button"
            className={`entry-key__choice ${art ? 'entry-key__choice--art' : ''} ${wrongOption === option ? 'entry-key__choice--wrong' : ''}`}
            onClick={() => choose(option)}
            disabled={locked}
            aria-label={option}
          >
            {art ? <KeyArtView art={art} className="entry-key__choice-art" /> : null}
            <span>{option}</span>
          </button>
        );
      })}
    </div>
  );
}

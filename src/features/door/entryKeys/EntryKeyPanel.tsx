import type { FinaleNotes } from '../../../core/storage/progressSchema.ts';
import type { EntryKeyDefinition } from '../../../domain/types.ts';
import { Typewriter } from '../../../ui/Typewriter.tsx';
import { ChoiceKey } from './ChoiceKey.tsx';
import { KeyArtView } from './KeyArtView.tsx';
import type { EntryKeyCallbacks } from './entryKeyProps.ts';
import { LampsKey } from './LampsKey.tsx';
import { NonogramKey } from './NonogramKey.tsx';
import { TextKey } from './TextKey.tsx';
import './entryKeys.css';

interface EntryKeyPanelProps extends EntryKeyCallbacks {
  entryKey: EntryKeyDefinition;
  finaleNotes: FinaleNotes;
  onFinaleNotesChange: (notes: FinaleNotes) => void;
}

/** Riddle plaque plus the matching input, chosen by the kind of entry key. */
export function EntryKeyPanel({ entryKey, finaleNotes, onFinaleNotesChange, ...callbacks }: EntryKeyPanelProps) {
  return (
    <div className="entry-key">
      <div className="entry-key__plaque">
        <span className={`entry-key__prompt serif ${entryKey.prompt.length > 40 ? 'entry-key__prompt--long' : ''}`}>
          <Typewriter text={entryKey.prompt} />
        </span>
        {entryKey.art ? <KeyArtView art={entryKey.art} className="entry-key__art" /> : null}
      </div>
      {entryKey.kind === 'text' ? <TextKey entryKey={entryKey} {...callbacks} /> : null}
      {entryKey.kind === 'choice' ? <ChoiceKey entryKey={entryKey} {...callbacks} /> : null}
      {entryKey.kind === 'lamps' ? <LampsKey entryKey={entryKey} {...callbacks} /> : null}
      {entryKey.kind === 'nonogram' ? (
        <NonogramKey
          entryKey={entryKey}
          notes={finaleNotes}
          onNotesChange={onFinaleNotesChange}
          {...callbacks}
        />
      ) : null}
    </div>
  );
}

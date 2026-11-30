import type { FinaleNotes } from '../../../core/storage/progressSchema.ts';
import type { EntryKeyDefinition } from '../../../domain/types.ts';
import { ChoiceKey } from './ChoiceKey.tsx';
import type { EntryKeyCallbacks } from './entryKeyProps.ts';
import { LampsKey } from './LampsKey.tsx';
import { NonogramKey } from './NonogramKey.tsx';
import { TextKey } from './TextKey.tsx';
import './entryKeys.css';

interface EntryKeyPanelProps extends EntryKeyCallbacks {
  entryKey: EntryKeyDefinition;
  finaleNotes: FinaleNotes;
  onFinaleNotesChange: (notes: FinaleNotes) => void;
  /** Nonogram clues earned so far (door 24 only). */
  earnedClues: ReadonlyMap<string, string>;
}

/** Riddle plaque plus the matching input, chosen by the kind of entry key. */
export function EntryKeyPanel({
  entryKey,
  finaleNotes,
  onFinaleNotesChange,
  earnedClues,
  ...callbacks
}: EntryKeyPanelProps) {
  return (
    <div className="entry-key">
      <div className="entry-key__plaque">
        <span className={`entry-key__prompt serif ${entryKey.prompt.length > 40 ? 'entry-key__prompt--long' : ''}`}>
          {entryKey.prompt}
        </span>
      </div>
      {entryKey.kind === 'text' ? <TextKey entryKey={entryKey} {...callbacks} /> : null}
      {entryKey.kind === 'choice' ? <ChoiceKey entryKey={entryKey} {...callbacks} /> : null}
      {entryKey.kind === 'lamps' ? <LampsKey entryKey={entryKey} {...callbacks} /> : null}
      {entryKey.kind === 'nonogram' ? (
        <NonogramKey
          entryKey={entryKey}
          earnedClues={earnedClues}
          notes={finaleNotes}
          onNotesChange={onFinaleNotesChange}
          {...callbacks}
        />
      ) : null}
    </div>
  );
}

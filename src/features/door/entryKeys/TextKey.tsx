import { useState, type FormEvent } from 'react';
import { matchesAnyAnswer } from '../../../core/answers/normalizeAnswer.ts';
import type { TextEntryKey } from '../../../domain/types.ts';
import { Button } from '../../../ui/Button.tsx';
import type { EntryKeyCallbacks } from './entryKeyProps.ts';

export function TextKey({ entryKey, onCorrect, onWrong, locked }: EntryKeyCallbacks & { entryKey: TextEntryKey }) {
  const [value, setValue] = useState('');
  const [wrong, setWrong] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (locked || value.trim() === '') {
      return;
    }
    if (matchesAnyAnswer(value, entryKey.acceptedAnswers)) {
      onCorrect();
    } else {
      setWrong(true);
      onWrong();
    }
  }

  return (
    <form className="entry-key__form" onSubmit={handleSubmit}>
      <label htmlFor="entry-key-input" className="entry-key__label">
        Dein Schlüssel
      </label>
      <input
        id="entry-key-input"
        className={`entry-key__input ${wrong ? 'entry-key__input--wrong' : ''}`}
        inputMode={entryKey.inputMode}
        autoComplete="off"
        autoCapitalize="characters"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setWrong(false);
        }}
        placeholder="?"
        disabled={locked}
        readOnly={entryKey.symbols !== undefined}
        aria-invalid={wrong}
      />
      {entryKey.symbols ? (
        <div className="entry-key__symbols">
          {entryKey.symbols.map((symbol) => (
            <button
              key={symbol}
              type="button"
              className="entry-key__symbol"
              onClick={() => {
                setValue((current) => current + symbol);
                setWrong(false);
              }}
              disabled={locked}
            >
              {symbol}
            </button>
          ))}
          <button
            type="button"
            className="entry-key__symbol entry-key__symbol--reset"
            onClick={() => {
              setValue('');
              setWrong(false);
            }}
            disabled={locked}
          >
            Löschen
          </button>
        </div>
      ) : null}
      <Button type="submit" fullWidth disabled={locked}>
        Aufschließen
      </Button>
    </form>
  );
}

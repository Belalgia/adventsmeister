import { useState, type FormEvent } from 'react';
import { matchesAnyAnswer } from '../../../core/answers/normalizeAnswer.ts';
import { nextCellState, type NonogramCellState } from '../../../core/nonogram/cellState.ts';
import type { FinaleNotes } from '../../../core/storage/progressSchema.ts';
import { columnLabel, rowLabel } from '../../../content/finale.ts';
import type { NonogramEntryKey } from '../../../domain/types.ts';
import { playSound } from '../../../services/sound/soundService.ts';
import { Button } from '../../../ui/Button.tsx';
import { NonogramBoard } from '../../../ui/NonogramBoard.tsx';
import type { EntryKeyCallbacks } from './entryKeyProps.ts';

interface NonogramKeyProps extends EntryKeyCallbacks {
  entryKey: NonogramEntryKey;
  /** Clues earned so far, by label ("Z4" → "3 3"). Missing labels show as empty. */
  earnedClues: ReadonlyMap<string, string>;
  notes: FinaleNotes;
  onNotesChange: (notes: FinaleNotes) => void;
}

function toCellState(value: number | undefined): NonogramCellState {
  return value === 1 || value === 2 ? value : 0;
}

function ClueLabel({ label, clue, vertical }: { label: string; clue: string | undefined; vertical: boolean }) {
  const numbers = clue?.split(' ') ?? [];
  return (
    <span className={`finale-clue ${vertical ? 'finale-clue--vertical' : ''}`}>
      {vertical ? null : <span className="finale-clue__label">{label}</span>}
      <span className={`finale-clue__value ${clue === undefined ? 'finale-clue__value--missing' : ''}`}>
        {clue === undefined
          ? '·'
          : vertical
            ? numbers.map((number, index) => <span key={index}>{number}</span>)
            : clue}
      </span>
      {vertical ? <span className="finale-clue__label">{label}</span> : null}
    </span>
  );
}

/**
 * Door 24: the clues earned behind doors 1–23 appear next to their row or column by themselves.
 * There is no explanation on purpose: how to read the clues is part of the riddle.
 * The painting is saved as progress.
 */
export function NonogramKey({ entryKey, earnedClues, onCorrect, onWrong, locked, notes, onNotesChange }: NonogramKeyProps) {
  const [answer, setAnswer] = useState('');
  const [wrong, setWrong] = useState(false);
  const { rowCount, columnCount } = entryKey;
  const cells = Array.from({ length: rowCount * columnCount }, (_, index) => toCellState(notes.cells[index]));

  function toggleCell(index: number) {
    playSound('tap');
    const nextCells = cells.map((cell, cellIndex) => (cellIndex === index ? nextCellState(cell) : cell));
    onNotesChange({ ...notes, cells: nextCells });
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (locked || answer.trim() === '') {
      return;
    }
    if (matchesAnyAnswer(answer, entryKey.acceptedAnswers)) {
      onCorrect();
    } else {
      setWrong(true);
      onWrong();
    }
  }

  return (
    <div className="entry-key__form">
      <NonogramBoard
        compact
        rowCount={rowCount}
        columnCount={columnCount}
        cells={cells}
        onToggle={toggleCell}
        disabled={locked}
        rowLabels={Array.from({ length: rowCount }, (_, row) => {
          const label = rowLabel(row);
          return <ClueLabel key={label} label={label} clue={earnedClues.get(label)} vertical={false} />;
        })}
        columnLabels={Array.from({ length: columnCount }, (_, column) => {
          const label = columnLabel(column);
          return <ClueLabel key={label} label={label} clue={earnedClues.get(label)} vertical />;
        })}
      />
      <form className="entry-key__form" onSubmit={handleSubmit}>
        <label htmlFor="finale-answer" className="entry-key__label">
          Was zeigt das Bild?
        </label>
        <input
          id="finale-answer"
          className={`entry-key__input ${wrong ? 'entry-key__input--wrong' : ''}`}
          autoComplete="off"
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value);
            setWrong(false);
          }}
          disabled={locked}
          aria-invalid={wrong}
        />
        <Button type="submit" fullWidth disabled={locked}>
          Aufschließen
        </Button>
      </form>
    </div>
  );
}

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
  notes: FinaleNotes;
  onNotesChange: (notes: FinaleNotes) => void;
}

function toCellState(value: number | undefined): NonogramCellState {
  return value === 1 || value === 2 ? value : 0;
}

function AxisLabel({ label, vertical }: { label: string; vertical: boolean }) {
  return <span className={`finale-axis ${vertical ? 'finale-axis--vertical' : ''}`}>{label}</span>;
}

/**
 * Door 24: a 20 × 20 board that shows only the names of its rows (Z1–Z20) and columns (S1–S20).
 * The player has written the fragments down herself behind doors 1–23 and has to work out on her own
 * how they fit. There is no explanation on purpose. The painting is saved as progress.
 */
export function NonogramKey({ entryKey, onCorrect, onWrong, locked, notes, onNotesChange }: NonogramKeyProps) {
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
        rowLabels={Array.from({ length: rowCount }, (_, row) => (
          <AxisLabel key={row} label={rowLabel(row)} vertical={false} />
        ))}
        columnLabels={Array.from({ length: columnCount }, (_, column) => (
          <AxisLabel key={column} label={columnLabel(column)} vertical />
        ))}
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

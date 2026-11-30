import { useState, type FormEvent } from 'react';
import { matchesAnyAnswer } from '../../../core/answers/normalizeAnswer.ts';
import type { FinaleNotes } from '../../../core/storage/progressSchema.ts';
import { columnLabel, rowLabel } from '../../../content/finale.ts';
import type { NonogramEntryKey } from '../../../domain/types.ts';
import { playSound } from '../../../services/sound/soundService.ts';
import { Button } from '../../../ui/Button.tsx';
import { nextCellState, type NonogramCellState } from '../../../core/nonogram/cellState.ts';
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

/**
 * Door 24: the player copies the 23 fragments next to the rows and columns,
 * paints the picture and types what it shows. Notes and painting are saved as progress.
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

  function updateClue(label: string, value: string) {
    onNotesChange({ ...notes, clues: { ...notes.clues, [label]: value } });
  }

  function clueInput(label: string, vertical: boolean) {
    return (
      <label className={`finale-clue ${vertical ? 'finale-clue--vertical' : ''}`}>
        <span className="finale-clue__label">{label}</span>
        <input
          className="finale-clue__input"
          value={notes.clues[label] ?? ''}
          onChange={(event) => updateClue(label, event.target.value)}
          inputMode="numeric"
          autoComplete="off"
          aria-label={`Hinweis ${label}`}
          disabled={locked}
        />
      </label>
    );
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
        rowLabels={Array.from({ length: rowCount }, (_, row) => clueInput(rowLabel(row), false))}
        columnLabels={Array.from({ length: columnCount }, (_, column) => clueInput(columnLabel(column), true))}
      />
      <p className="entry-key__hint">Tippen: leer → ausmalen → ×</p>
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

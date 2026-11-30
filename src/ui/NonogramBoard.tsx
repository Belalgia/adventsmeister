import type { ReactNode } from 'react';
import type { NonogramCellState } from '../core/nonogram/cellState.ts';
import './NonogramBoard.css';

interface NonogramBoardProps {
  rowCount: number;
  columnCount: number;
  cells: readonly NonogramCellState[];
  onToggle: (index: number) => void;
  rowLabels: readonly ReactNode[];
  columnLabels: readonly ReactNode[];
  disabled?: boolean;
  /** Smaller labels for large grids. */
  compact?: boolean;
}

/**
 * Nonogram grid with labels on the left and on top.
 * Cells keep a fixed size; their content never influences the layout.
 */
export function NonogramBoard({
  rowCount,
  columnCount,
  cells,
  onToggle,
  rowLabels,
  columnLabels,
  disabled = false,
  compact = false,
}: NonogramBoardProps) {
  return (
    <div
      className={compact ? 'nonogram nonogram--compact' : 'nonogram'}
      style={{
        gridTemplateColumns: `auto repeat(${columnCount}, minmax(0, 1fr))`,
        gridTemplateRows: `auto repeat(${rowCount}, minmax(0, 1fr))`,
      }}
    >
      <span className="nonogram__corner" />
      {columnLabels.map((label, column) => (
        <span key={`c${column}`} className="nonogram__label nonogram__label--column">
          {label}
        </span>
      ))}
      {Array.from({ length: rowCount }, (_, row) => [
        <span key={`r${row}`} className="nonogram__label nonogram__label--row">
          {rowLabels[row]}
        </span>,
        ...Array.from({ length: columnCount }, (_, column) => {
          const index = row * columnCount + column;
          const state = cells[index] ?? 0;
          return (
            <button
              key={index}
              type="button"
              className={`nonogram__cell nonogram__cell--${state}`}
              onClick={() => onToggle(index)}
              disabled={disabled}
              aria-label={`Zeile ${row + 1}, Spalte ${column + 1}: ${state === 1 ? 'ausgemalt' : state === 2 ? 'markiert' : 'leer'}`}
            >
              {state === 2 ? <span aria-hidden="true">×</span> : null}
            </button>
          );
        }),
      ])}
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './mirrorBeam.css';
import { MIRROR_BEAM_LEVEL as LEVEL } from './mirrorBeamLevel.ts';
import { flipMirrorAt, isMirror, traceBeam } from './mirrorBeamLogic.ts';

const CELL = 10;

/** Flip the mirrors until the light reaches the star. */
export function MirrorBeamChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [board, setBoard] = useState<readonly string[]>(LEVEL.board);
  const [flips, setFlips] = useState(0);
  const beam = useMemo(() => traceBeam(board, LEVEL.entryRow), [board]);
  const rows = board.length;
  const columns = board[0]?.length ?? 0;
  const won = beam.reachedStar;
  const lost = !won && flips >= LEVEL.maxFlips;

  useEffect(() => {
    if (won) {
      const timer = window.setTimeout(onSolved, 900);
      return () => window.clearTimeout(timer);
    }
    if (lost) {
      onFailed();
    }
    return undefined;
  }, [won, lost, onSolved, onFailed]);

  function flipAt(row: number, column: number) {
    if (won || lost || !isMirror(board[row]?.[column])) {
      return;
    }
    playSound('tap');
    setBoard(flipMirrorAt(board, { row, column }));
    setFlips((count) => count + 1);
  }

  // The light starts at the lantern left of the board and runs through the centres of its cells.
  const centre = (row: number, column: number) => `${(column + 1) * CELL + CELL / 2},${row * CELL + CELL / 2}`;
  const beamPoints = [`${CELL / 2},${LEVEL.entryRow * CELL + CELL / 2}`, ...beam.path.map((p) => centre(p.row, p.column))];
  if (!won) {
    // Where it stops: up to the edge of the present or of the board.
    const last = beam.path[beam.path.length - 1] ?? { row: LEVEL.entryRow, column: -1 };
    const end = beam.stoppedBefore;
    const x = (column: number) => (column + 1) * CELL + CELL / 2;
    const y = (row: number) => row * CELL + CELL / 2;
    beamPoints.push(`${(x(last.column) + x(end.column)) / 2},${(y(last.row) + y(end.row)) / 2}`);
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Drehungen: {flips} / {LEVEL.maxFlips}
        </span>
        <span>{won ? 'Der Stern leuchtet!' : ''}</span>
      </div>
      <svg
        className="mirror-board challenge-board"
        viewBox={`0 0 ${(columns + 1) * CELL} ${rows * CELL}`}
        role="group"
        aria-label="Spiegelfeld"
      >
        <rect x={CELL} y="0" width={columns * CELL} height={rows * CELL} className="mirror-board__floor" />
        <text x={CELL / 2} y={LEVEL.entryRow * CELL + CELL / 2} className="mirror-board__lantern" textAnchor="middle" dominantBaseline="central">
          🏮
        </text>
        {board.map((line, row) =>
          [...line].map((cell, column) => {
            const x = (column + 1) * CELL;
            const y = row * CELL;
            const key = `${row}-${column}`;
            if (isMirror(cell)) {
              const [x1, y1, x2, y2] = cell === '/' ? [x + 2, y + CELL - 2, x + CELL - 2, y + 2] : [x + 2, y + 2, x + CELL - 2, y + CELL - 2];
              return (
                <g key={key} className="mirror-board__mirror" onClick={() => flipAt(row, column)} role="button" aria-label={`Spiegel ${row + 1}-${column + 1}`}>
                  <rect x={x} y={y} width={CELL} height={CELL} className="mirror-board__hit" />
                  <line x1={x1} y1={y1} x2={x2} y2={y2} />
                </g>
              );
            }
            if (cell === '#') {
              return (
                <text key={key} x={x + CELL / 2} y={y + CELL / 2} textAnchor="middle" dominantBaseline="central" className="mirror-board__icon">
                  🎁
                </text>
              );
            }
            if (cell === '*') {
              return (
                <text key={key} x={x + CELL / 2} y={y + CELL / 2} textAnchor="middle" dominantBaseline="central" className={`mirror-board__icon ${won ? 'mirror-board__star--lit' : 'mirror-board__star'}`}>
                  ⭐
                </text>
              );
            }
            return null;
          }),
        )}
        <polyline points={beamPoints.join(' ')} className="mirror-board__beam" />
      </svg>
    </div>
  );
}

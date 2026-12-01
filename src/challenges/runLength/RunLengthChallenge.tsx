import { useEffect, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import '../shared/challenge.css';
import './runLength.css';
import { RUN_LENGTH_MAX_MISTAKES as MAX_MISTAKES, RUN_LENGTH_PICTURE as PICTURE } from './runLengthLevel.ts';
import { encodeRow, sameCode } from './runLengthLogic.ts';

const WIDTH = PICTURE[0]?.length ?? 8;

/** Write every row of the picture as a code of run lengths. */
export function RunLengthChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [row, setRow] = useState(0);
  const [code, setCode] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [codes, setCodes] = useState<number[][]>([]);
  const won = row >= PICTURE.length;
  const lost = mistakes > MAX_MISTAKES;

  useEffect(() => {
    if (won) {
      onSolved();
    } else if (lost) {
      onFailed();
    }
  }, [won, lost, onSolved, onFailed]);

  function type(value: number) {
    if (won || lost) {
      return;
    }
    playSound('tap');
    setWrong(false);
    setCode([...code, value]);
  }

  function check() {
    const pixels = PICTURE[row];
    if (pixels === undefined || code.length === 0) {
      return;
    }
    if (sameCode(code, encodeRow(pixels))) {
      playSound('fragmentSparkle');
      setCodes([...codes, code]);
      setCode([]);
      setRow(row + 1);
    } else {
      playSound('wrongKey');
      setWrong(true);
      setMistakes(mistakes + 1);
      setCode([]);
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Zeile {Math.min(row + 1, PICTURE.length)} / {PICTURE.length}
        </span>
        <span>
          Fehler {mistakes} / {MAX_MISTAKES}
        </span>
      </div>
      <div className="rle-picture challenge-board">
        {PICTURE.map((line, lineIndex) => (
          <div key={lineIndex} className={`rle-row ${lineIndex === row ? 'rle-row--current' : ''}`}>
            <div className="rle-row__pixels" style={{ gridTemplateColumns: `repeat(${WIDTH}, minmax(0, 1fr))` }}>
              {[...line].map((pixel, column) => (
                <span key={column} className={`rle-pixel ${pixel === '#' ? 'rle-pixel--dark' : ''}`} />
              ))}
            </div>
            <span className="rle-row__code">{codes[lineIndex]?.join(' ') ?? (lineIndex === row ? code.join(' ') || '…' : '')}</span>
          </div>
        ))}
      </div>
      {won ? null : (
        <>
          <p className={`rle-entry ${wrong ? 'rle-entry--wrong' : ''}`}>{wrong ? 'Stimmt nicht, nochmal.' : 'Tippe den Code der markierten Zeile.'}</p>
          <div className="rle-keys challenge-board">
            {Array.from({ length: WIDTH + 1 }, (_, value) => (
              <button key={value} type="button" className="rle-key" onClick={() => type(value)}>
                {value}
              </button>
            ))}
            <button type="button" className="rle-key" onClick={() => setCode(code.slice(0, -1))}>
              ⌫
            </button>
          </div>
          <div className="challenge-actions">
            <Button onClick={check} disabled={code.length === 0}>
              Prüfen
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

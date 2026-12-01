import { useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { Countdown } from '../shared/Countdown.tsx';
import { useCountdown } from '../shared/useCountdown.ts';
import '../shared/challenge.css';
import './mystery.css';
import { MYSTERY_CASE as CASE, MYSTERY_STORY } from './mysteryLevel.ts';
import { possibleThieves, statementText, wrongCells, type CellEntry } from './mysteryLogic.ts';

type Phase = 'table' | 'accuse' | 'done';

const NEXT_ENTRY: Record<string, CellEntry> = { null: 'true', true: 'false', false: null };

/** Fill in the truth table, then name the thief. */
export function MysteryChallenge({ onSolved, onFailed }: ChallengeProps) {
  const count = CASE.suspects.length;
  const [entries, setEntries] = useState<CellEntry[][]>(() => CASE.statements.map(() => Array<CellEntry>(count).fill(null)));
  const [checksUsed, setChecksUsed] = useState(0);
  const [message, setMessage] = useState('');
  const [phase, setPhase] = useState<Phase>('table');
  const remainingMs = useCountdown(CASE.timeLimitMs, onFailed, phase !== 'done');

  function cycle(statement: number, thief: number) {
    if (phase !== 'table') {
      return;
    }
    playSound('tap');
    setMessage('');
    setEntries(
      entries.map((row, rowIndex) =>
        rowIndex === statement ? row.map((entry, column) => (column === thief ? NEXT_ENTRY[String(entry)] ?? null : entry)) : row,
      ),
    );
  }

  function check() {
    const wrong = wrongCells(CASE, entries);
    const used = checksUsed + 1;
    setChecksUsed(used);
    if (wrong === 0) {
      playSound('fragmentSparkle');
      setMessage('Die Tabelle stimmt. Wer war es?');
      setPhase('accuse');
      return;
    }
    if (used >= CASE.maxChecks) {
      setPhase('done');
      onFailed();
      return;
    }
    playSound('wrongKey');
    setMessage(wrong === 1 ? '1 Feld stimmt noch nicht.' : `${wrong} Felder stimmen noch nicht.`);
  }

  function accuse(suspect: number) {
    if (phase !== 'accuse') {
      return;
    }
    setPhase('done');
    if (possibleThieves(CASE).includes(suspect)) {
      onSolved();
    } else {
      onFailed();
    }
  }

  const falseCount = (thief: number) => entries.filter((row) => row[thief] === 'false').length;

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Prüfen: {checksUsed} / {CASE.maxChecks}
        </span>
        <Countdown remainingMs={remainingMs} />
      </div>
      <div className="mystery-story">
        {MYSTERY_STORY.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <ul className="mystery-statements">
          {CASE.suspects.map((name, speaker) => (
            <li key={name}>
              <strong>{name}:</strong> {statementText(CASE, speaker)}
            </li>
          ))}
        </ul>
      </div>
      <div className="mystery-table-wrap">
        <table className="mystery-table">
          <thead>
            <tr>
              <th scope="col" className="mystery-table__corner">
                Wenn der Dieb … ist
              </th>
              {CASE.suspects.map((name) => (
                <th key={name} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CASE.suspects.map((speaker, statement) => (
              <tr key={speaker}>
                <th scope="row">{speaker} sagt</th>
                {CASE.suspects.map((thief, column) => {
                  const entry = entries[statement]?.[column] ?? null;
                  return (
                    <td key={thief}>
                      <button
                        type="button"
                        className={`mystery-cell mystery-cell--${String(entry)}`}
                        onClick={() => cycle(statement, column)}
                        disabled={phase !== 'table'}
                        aria-label={`${speaker} sagt, wenn ${thief} der Dieb ist: ${entry === null ? 'leer' : entry === 'true' ? 'wahr' : 'falsch'}`}
                      >
                        {entry === 'true' ? 'wahr' : entry === 'false' ? 'falsch' : ''}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="mystery-table__sum">
              <th scope="row">Lügen</th>
              {CASE.suspects.map((thief, column) => (
                <td key={thief}>{falseCount(column)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className={`challenge-message ${message && phase === 'table' ? 'challenge-message--error' : ''}`} role="status">
        {message}
      </p>
      {phase === 'table' ? (
        <div className="challenge-actions">
          <Button onClick={check}>Tabelle prüfen</Button>
        </div>
      ) : null}
      {phase === 'accuse' ? (
        <div className="mystery-accuse">
          {CASE.suspects.map((name, suspect) => (
            <Button key={name} variant="secondary" onClick={() => accuse(suspect)}>
              {name}
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

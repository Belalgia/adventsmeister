import { useEffect, useMemo, useState } from 'react';
import type { ChallengeProps } from '../../domain/types.ts';
import { playSound } from '../../services/sound/soundService.ts';
import '../shared/challenge.css';
import './treeDecor.css';
import { TREE_DECOR_MAX_WRONG_TAPS as MAX_WRONG, TREE_DECOR_TREES } from './treeDecorLevel.ts';
import { DECOR_RULES, findMistakes, type Ornament } from './treeDecorLogic.ts';

const ORNAMENT_ICON: Record<Ornament, string> = { '*': '⭐', r: '🔴', b: '🔵', c: '🕯️', g: '🔔' };

/** Find every ornament that breaks a rule. */
export function TreeDecorChallenge({ onSolved, onFailed }: ChallengeProps) {
  const [treeIndex, setTreeIndex] = useState(0);
  const [found, setFound] = useState<ReadonlySet<string>>(() => new Set());
  const [wrongTaps, setWrongTaps] = useState(0);
  const [lastWrong, setLastWrong] = useState<string | null>(null);
  const tree = TREE_DECOR_TREES[treeIndex];
  const mistakes = useMemo(() => (tree ? findMistakes(tree) : []), [tree]);
  const won = treeIndex >= TREE_DECOR_TREES.length;
  const lost = wrongTaps > MAX_WRONG;

  useEffect(() => {
    if (won) {
      onSolved();
    } else if (lost) {
      onFailed();
    }
  }, [won, lost, onSolved, onFailed]);

  useEffect(() => {
    if (!won && mistakes.length > 0 && found.size === mistakes.length) {
      const timer = window.setTimeout(() => {
        setFound(new Set());
        setLastWrong(null);
        setTreeIndex((index) => index + 1);
      }, 900);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [found, mistakes, won]);

  if (!tree) {
    return null;
  }

  function tap(row: number, column: number) {
    const key = `${row}-${column}`;
    if (won || lost || found.has(key) || found.size === mistakes.length) {
      return;
    }
    if (mistakes.some((cell) => cell.row === row && cell.column === column)) {
      playSound('tap');
      setFound(new Set(found).add(key));
    } else {
      playSound('wrongKey');
      setLastWrong(key);
      setWrongTaps(wrongTaps + 1);
    }
  }

  return (
    <div className="challenge">
      <div className="challenge-status">
        <span>
          Baum {treeIndex + 1} / {TREE_DECOR_TREES.length} · gefunden {found.size} / {mistakes.length}
        </span>
        <span>
          Fehlgriffe {wrongTaps} / {MAX_WRONG}
        </span>
      </div>
      <ul className="decor-rules">
        {DECOR_RULES.map((rule) => (
          <li key={rule.text}>{rule.text}</li>
        ))}
      </ul>
      <div className="decor-tree challenge-board">
        {tree.map((line, row) => (
          <div key={row} className="decor-tree__row">
            {[...line].map((ornament, column) => {
              const key = `${row}-${column}`;
              return (
                <button
                  key={key}
                  type="button"
                  className={[
                    'decor-ornament',
                    found.has(key) ? 'decor-ornament--found' : '',
                    lastWrong === key ? 'decor-ornament--wrong' : '',
                  ].join(' ')}
                  onClick={() => tap(row, column)}
                  aria-label={`Reihe ${row + 1}, Platz ${column + 1}`}
                >
                  {ORNAMENT_ICON[ornament as Ornament]}
                </button>
              );
            })}
          </div>
        ))}
        <div className="decor-tree__trunk" aria-hidden="true" />
      </div>
    </div>
  );
}

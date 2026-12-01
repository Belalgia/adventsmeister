import { useEffect, useMemo, useState } from 'react';
import { playSound } from '../../../services/sound/soundService.ts';
import { Button } from '../../../ui/Button.tsx';
import { decodeWith, encode, isDecoded, symbolsOnSigns, type SecretScriptLevel } from './secretScriptLogic.ts';

interface SecretScriptGameProps {
  level: SecretScriptLevel;
  onSolved: () => void;
  onFailed: () => void;
}

function Sign({ symbols, letters, arrow }: { symbols: string[]; letters: ReadonlyMap<string, string>; arrow: string }) {
  return (
    <div className="secret__sign">
      <span className="secret__arrow" aria-hidden="true">
        {arrow}
      </span>
      <div className="secret__glyphs">
        {symbols.map((symbol, index) =>
          symbol === ' ' ? (
            <span key={index} className="secret__gap" />
          ) : (
            <span key={index} className="secret__glyph">
              <span className="secret__symbol">{symbol}</span>
              <span className="secret__letter">{letters.get(symbol) ?? ''}</span>
            </span>
          ),
        )}
      </div>
    </div>
  );
}

/** Work out which letter every symbol stands for. The letters appear under the symbols on both signs. */
export function SecretScriptGame({ level, onSolved, onFailed }: SecretScriptGameProps) {
  const [guesses, setGuesses] = useState<Map<string, string>>(() => new Map());
  const [checks, setChecks] = useState(0);
  const [message, setMessage] = useState('');
  const [won, setWon] = useState(false);
  const symbols = useMemo(() => symbolsOnSigns(level), [level]);

  useEffect(() => {
    if (won) {
      const timer = window.setTimeout(onSolved, 900);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [won, onSolved]);

  function setLetter(symbol: string, value: string) {
    const letter = value.toUpperCase().replace(/[^A-ZÄÖÜ]/g, '').slice(-1);
    const next = new Map(guesses);
    if (letter === '') {
      next.delete(symbol);
    } else {
      next.set(symbol, letter);
    }
    setGuesses(next);
    setMessage('');
  }

  function check() {
    if (won) {
      return;
    }
    if (isDecoded(level, guesses)) {
      playSound('fragmentSparkle');
      setWon(true);
      setMessage(`„${level.message}“`);
      return;
    }
    const used = checks + 1;
    setChecks(used);
    playSound('wrongKey');
    if (used >= level.maxChecks) {
      onFailed();
      return;
    }
    setMessage('Das ergibt noch keinen Sinn.');
  }

  return (
    <div className="secret">
      <div className="challenge-status">
        <span>Wegweiser</span>
        <span>
          Prüfen {checks} / {level.maxChecks}
        </span>
      </div>
      <div className="secret__post">
        <Sign symbols={encode(level, level.knownWord)} letters={guesses} arrow="←" />
        <Sign symbols={encode(level, level.message)} letters={guesses} arrow="→" />
      </div>
      <div className="secret__key" aria-label="Deine Zuordnung">
        {symbols.map((symbol) => (
          <label key={symbol} className="secret__pair">
            <span className="secret__symbol">{symbol}</span>
            <input
              className="secret__input"
              value={guesses.get(symbol) ?? ''}
              onChange={(event) => setLetter(symbol, event.target.value)}
              maxLength={2}
              autoCapitalize="characters"
              autoComplete="off"
              aria-label={`Buchstabe für ${symbol}`}
              disabled={won}
            />
          </label>
        ))}
      </div>
      <p className="secret__preview serif" aria-live="polite">
        {decodeWith(level, guesses)}
      </p>
      {message ? <p className="secret__message">{message}</p> : null}
      <div className="challenge-actions">
        <Button onClick={check} disabled={won || decodeWith(level, guesses).includes('·')}>
          Prüfen
        </Button>
      </div>
    </div>
  );
}

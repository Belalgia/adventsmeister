import { useEffect, useState } from 'react';
import { playSound } from '../../../services/sound/soundService.ts';
import { Button } from '../../../ui/Button.tsx';
import { ESCAPE_START, tryChestCode, tryDoor, type EscapeRoomLevel, type Hotspot } from './escapeRoomLogic.ts';

const CANDLE_COLORS: Record<string, string> = { red: '#A8262B', green: '#1E5A43', gold: '#E2B04A' };
const DIAL_NAMES = ['Rot', 'Grün', 'Gold'] as const;

interface EscapeRoomGameProps {
  level: EscapeRoomLevel;
  onSolved: () => void;
  onFailed: () => void;
}

/** Look around the dungeon, open the chest, take the key, open the door. */
export function EscapeRoomGame({ level, onSolved, onFailed }: EscapeRoomGameProps) {
  const [state, setState] = useState(ESCAPE_START);
  const [looking, setLooking] = useState<Hotspot | null>(null);
  const [dials, setDials] = useState<number[]>([0, 0, 0]);
  const [message, setMessage] = useState('');
  const lost = state.wrongCodes > level.maxWrongCodes;

  useEffect(() => {
    if (state.escaped) {
      const timer = window.setTimeout(onSolved, 700);
      return () => window.clearTimeout(timer);
    }
    if (lost) {
      onFailed();
    }
    return undefined;
  }, [state.escaped, lost, onSolved, onFailed]);

  function look(spot: Hotspot) {
    playSound('tap');
    setMessage('');
    setLooking(spot);
    if (spot === 'rug') {
      setState({ ...state, noteFound: true });
    }
    if (spot === 'door') {
      const next = tryDoor(state);
      setState(next);
      setMessage(next.escaped ? 'Der Schlüssel passt. Die Tür knarrt auf!' : 'Die Tür ist fest verschlossen. Hier fehlt ein Schlüssel.');
      if (next.escaped) {
        playSound('unlock');
      }
    }
  }

  function turnDial(index: number) {
    playSound('tap');
    setDials(dials.map((value, dialIndex) => (dialIndex === index ? (value + 1) % 10 : value)));
  }

  function openChest() {
    const next = tryChestCode(level, state, dials.join(''));
    setState(next);
    if (next.chestOpen) {
      playSound('unlock');
      setMessage('Klick! In der Truhe liegt ein schwerer Eisenschlüssel. Du nimmst ihn.');
    } else {
      playSound('wrongKey');
      const left = level.maxWrongCodes - next.wrongCodes;
      setMessage(left >= 0 ? `Die Truhe bleibt zu. Noch ${left} Fehlversuche, dann hört Griesgram uns.` : '');
    }
  }

  return (
    <div className="escape">
      <div className="challenge-status">
        <span>Im Gepäck: {state.keyFound ? '🗝️ Schlüssel' : state.noteFound ? '📜 Zettel' : 'nichts'}</span>
        <span>
          Fehlversuche {state.wrongCodes} / {level.maxWrongCodes}
        </span>
      </div>
      <div className="escape__room">
        {(
          [
            ['shelf', '🕯️', 'Regal'],
            ['chest', state.chestOpen ? '📭' : '🧰', 'Truhe'],
            ['straw', '🌾', 'Strohhaufen'],
            ['rug', '🟫', 'Teppich'],
            ['door', '🚪', 'Tür'],
          ] as const
        ).map(([spot, icon, label]) => (
          <button key={spot} type="button" className={`escape__spot ${looking === spot ? 'escape__spot--active' : ''}`} onClick={() => look(spot)}>
            <span className="escape__icon" aria-hidden="true">
              {icon}
            </span>
            {label}
          </button>
        ))}
      </div>
      <div className="escape__detail">
        {looking === null ? <p>Sieh dich in der Zelle um. Tippe an, was du untersuchen willst.</p> : null}
        {looking === 'straw' ? <p>Nur Stroh. Es kitzelt in der Nase. Hier ist nichts.</p> : null}
        {looking === 'rug' ? <p className="escape__note">Unter dem Teppich liegt ein Zettel: „{level.note}“</p> : null}
        {looking === 'shelf' ? (
          <div className="escape__shelf" aria-label="Kerzen auf dem Regal">
            {level.candles.map((group) => (
              <div key={group.color} className="escape__candles">
                {[...group.candles].map((candle, index) => (
                  <span key={index} className="escape__candle" style={{ background: CANDLE_COLORS[group.color] }}>
                    {candle === '1' ? <span className="escape__flame" /> : null}
                  </span>
                ))}
              </div>
            ))}
          </div>
        ) : null}
        {looking === 'chest' ? (
          state.chestOpen ? (
            <p>Die Truhe ist leer. Den Schlüssel hast du schon.</p>
          ) : (
            <div className="escape__lock">
              <p>Ein Schloss mit drei Rädchen in Rot, Grün und Gold.</p>
              <div className="escape__dials">
                {dials.map((value, index) => (
                  <button
                    key={DIAL_NAMES[index]}
                    type="button"
                    className="escape__dial serif"
                    style={{ borderColor: Object.values(CANDLE_COLORS)[index] }}
                    onClick={() => turnDial(index)}
                    aria-label={`Rädchen ${DIAL_NAMES[index]}: ${value}`}
                  >
                    {value}
                  </button>
                ))}
              </div>
              <Button onClick={openChest} disabled={lost}>
                Öffnen
              </Button>
            </div>
          )
        ) : null}
        {looking === 'door' ? <p>Eine schwere Eichentür mit Eisenbeschlägen.</p> : null}
        {message ? <p className="escape__message">{message}</p> : null}
      </div>
    </div>
  );
}

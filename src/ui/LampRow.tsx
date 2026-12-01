import './LampRow.css';

interface LampRowProps {
  placeValues: readonly number[];
  /** Hide the numbers above the bulbs. */
  hideValues?: boolean;
  lampsOn: readonly boolean[];
  onToggle: (index: number) => void;
  disabled?: boolean;
}

/** A Christmas light chain whose bulbs carry place values (binary numbers). */
export function LampRow({ placeValues, hideValues = false, lampsOn, onToggle, disabled = false }: LampRowProps) {
  return (
    <div className="lamp-row">
      <svg className="lamp-row__wire" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 2 Q25 10 50 2 T100 2" fill="none" stroke="#2b4a3c" strokeWidth="1.5" />
      </svg>
      {placeValues.map((value, index) => {
        const on = lampsOn[index] ?? false;
        return (
          <div key={value} className="lamp-row__slot">
            {hideValues ? null : <span className="lamp-row__value serif">{value}</span>}
            <button
              type="button"
              className={`lamp-row__bulb ${on ? 'lamp-row__bulb--on' : ''}`}
              onClick={() => onToggle(index)}
              aria-pressed={on}
              aria-label={hideValues ? `Lampe ${index + 1}, ${on ? 'an' : 'aus'}` : `Lampe mit Wert ${value}, ${on ? 'an' : 'aus'}`}
              disabled={disabled}
            />
          </div>
        );
      })}
    </div>
  );
}

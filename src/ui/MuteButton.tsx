import { setSoundEnabled, useSoundEnabled } from '../services/sound/soundSettings.ts';
import './MuteButton.css';

/** Speaker switch in the top right corner: turns all sounds and music on or off. */
export function MuteButton() {
  const enabled = useSoundEnabled();
  return (
    <button
      type="button"
      className="mute-button"
      onClick={() => setSoundEnabled(!enabled)}
      aria-pressed={!enabled}
      aria-label={enabled ? 'Ton ausschalten' : 'Ton einschalten'}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
        {enabled ? (
          <path
            d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ) : (
          <path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}

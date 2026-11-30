import './Padlock.css';

interface PadlockProps {
  size: number;
  color?: string;
  /** Plays the wiggle animation once per change of this counter (0 = no wiggle). */
  wiggleKey?: number;
  open?: boolean;
  /** Warm light shining out of the keyhole (only meaningful while opening). */
  keyholeLight?: boolean;
  className?: string;
}

/**
 * The padlock used on doors and on the access screen.
 * It pivots at the top of the shackle, so the wiggle looks like a hanging lock.
 */
export function Padlock({
  size,
  color = 'var(--color-gold)',
  wiggleKey = 0,
  open = false,
  keyholeLight = false,
  className = '',
}: PadlockProps) {
  const classes = ['padlock', open ? 'padlock--open' : '', className].filter(Boolean).join(' ');
  return (
    <span className={classes} style={{ width: size, height: size * 1.1 }}>
      <svg
        key={wiggleKey}
        className={wiggleKey > 0 ? 'padlock__svg padlock__svg--wiggle' : 'padlock__svg'}
        viewBox="0 0 40 44"
        width={size}
        height={size * 1.1}
        aria-hidden="true"
      >
        <path
          className="padlock__shackle"
          d="M11 20V13a9 9 0 0 1 18 0v7"
          fill="none"
          stroke={color}
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <rect x="5" y="20" width="30" height="22" rx="4" fill="none" stroke={color} strokeWidth={3.6} />
        <line
          className="padlock__keyhole"
          x1="20"
          y1="27"
          x2="20"
          y2="34"
          stroke={keyholeLight ? '#fffae1' : color}
          strokeWidth={3.6}
          strokeLinecap="round"
        />
      </svg>
      {keyholeLight ? <span className="padlock__light" /> : null}
    </span>
  );
}

/** Inline SVG icons. All decorative unless a label is passed. */

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
  label?: string;
}

function a11y(label?: string) {
  return label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const };
}

export function StarIcon({ size = 24, color = 'currentColor', className, label, filled = true }: IconProps & { filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...a11y(label)}>
      <path
        d="M12 2.5l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20l1.4-6.4L2.7 9.2l6.5-.7z"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={filled ? 0 : 1.6}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Red Santa hat with a white brim and bobble; outlined light so it stays visible on red. */
export function SantaHatIcon({ size = 24, className, label }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} {...a11y(label)}>
      <path
        d="M4.5 17.5C5.5 11 9 5.5 14 5c3 .3 4.2 2.6 4.6 5.6"
        fill="#c8262d"
        stroke="#fff6e6"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      <path d="M4.5 17.5C8 15 13 14.6 17.8 15.2L18.6 10.6C14 9.8 8.5 11.5 4.5 17.5z" fill="#c8262d" />
      <rect x="3" y="16.2" width="17" height="4.3" rx="2.1" fill="#fff6e6" stroke="#3a1e12" strokeWidth={0.6} />
      <circle cx="18.8" cy="10.4" r="2.4" fill="#fff6e6" stroke="#3a1e12" strokeWidth={0.6} />
    </svg>
  );
}

export function ChevronLeftIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15 5l-7 7 7 7" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    </svg>
  );
}

export function CopyIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke={color} strokeWidth={2} />
      <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke={color} strokeWidth={2} />
    </svg>
  );
}

export function ResetIcon({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M4 4v5h5" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

import { useEffect, useState } from 'react';

const MS_PER_CHARACTER = 22;

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
}

/**
 * Writes its text letter by letter, like a typewriter. A tap shows the rest at once.
 * The full text is always in the page for screen readers; only the visible part grows.
 */
export function Typewriter({ text, className }: { text: string; className?: string }) {
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? text.length : 0));

  useEffect(() => {
    if (shown >= text.length) {
      return undefined;
    }
    const timer = window.setTimeout(() => setShown((count) => count + 1), MS_PER_CHARACTER);
    return () => window.clearTimeout(timer);
  }, [shown, text]);

  return (
    <span className={className} onClick={() => setShown(text.length)} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, shown)}</span>
      {/* The rest keeps its space, so the layout does not jump while writing. */}
      <span aria-hidden="true" style={{ visibility: 'hidden' }}>
        {text.slice(shown)}
      </span>
    </span>
  );
}

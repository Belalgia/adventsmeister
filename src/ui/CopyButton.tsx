import { useEffect, useRef, useState } from 'react';
import { CopyIcon } from './icons.tsx';
import './CopyButton.css';

const FEEDBACK_MS = 1500;

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), FEEDBACK_MS);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" className="copy-button" onClick={copy}>
      <CopyIcon size={16} />
      <span>{copied ? 'Kopiert' : 'Kopieren'}</span>
    </button>
  );
}

import { useEffect, useRef, type ReactNode } from 'react';
import './Dialog.css';

interface DialogProps {
  title: string;
  children: ReactNode;
  actions: ReactNode;
  icon?: ReactNode;
}

/**
 * Modal card on a dimmed backdrop. Focus moves into the dialog when it opens.
 * The calendar only shows dialogs that require an explicit decision, so there is no close-on-backdrop.
 */
export function Dialog({ title, children, actions, icon }: DialogProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    cardRef.current?.focus();
  }, []);

  return (
    <div className="dialog-backdrop">
      <div
        className="dialog-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        tabIndex={-1}
        ref={cardRef}
      >
        {icon ? <div className="dialog-icon">{icon}</div> : null}
        <h2 id="dialog-title" className="dialog-title serif">
          {title}
        </h2>
        <div className="dialog-body">{children}</div>
        <div className="dialog-actions">{actions}</div>
      </div>
    </div>
  );
}

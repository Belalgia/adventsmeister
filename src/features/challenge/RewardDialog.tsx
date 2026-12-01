import { useEffect } from 'react';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { Dialog } from '../../ui/Dialog.tsx';
import { StarIcon } from '../../ui/icons.tsx';
import { RewardValue } from './RewardValue.tsx';
import './RewardDialog.css';

interface RewardDialogProps {
  isPadlockCode: boolean;
  value: string;
  onClose: () => void;
}

/** Shown once after a won challenge: the fragment (doors 1–23) or the padlock code (door 24). */
export function RewardDialog({ isPadlockCode, value, onClose }: RewardDialogProps) {
  useEffect(() => {
    playSound('challengeWon');
    const timer = window.setTimeout(() => playSound('fragmentSparkle'), 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Dialog
      title="Geschafft!"
      icon={<StarIcon size={44} color="var(--color-red)" />}
      actions={<Button onClick={onClose}>Zum Kalender</Button>}
    >
      <p className="reward-dialog__label">{isPadlockCode ? 'Der Code für dein Zahlenschloss' : 'Deine Fragmente'}</p>
      <RewardValue value={value} />
      <p className="reward-dialog__note">
        {isPadlockCode ? 'Merk ihn dir gut bis Heiligabend.' : 'Schreib sie dir gut auf.'}
      </p>
    </Dialog>
  );
}

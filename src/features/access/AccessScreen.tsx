import { useState, type FormEvent } from 'react';
import { VAULT } from '../../config/vault.generated.ts';
import { unlockVault, type UnlockedVault, type Vault } from '../../core/crypto/secretVault.ts';
import { playSound } from '../../services/sound/soundService.ts';
import { Button } from '../../ui/Button.tsx';
import { Padlock } from '../../ui/Padlock.tsx';
import { NightScene } from '../scenery/NightScene.tsx';
import './AccessScreen.css';

const UNLOCK_ANIMATION_MS = 1100;

interface AccessScreenProps {
  onUnlocked: (session: UnlockedVault) => void;
  vault?: Vault;
}

type Status = 'idle' | 'checking' | 'wrong' | 'unlocking';

export function AccessScreen({ onUnlocked, vault = VAULT }: AccessScreenProps) {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [wiggle, setWiggle] = useState(0);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === 'checking' || status === 'unlocking' || code.trim() === '') {
      return;
    }
    setStatus('checking');
    const session = await unlockVault(vault, code);
    if (!session) {
      playSound('wrongKey');
      setWiggle((count) => count + 1);
      setStatus('wrong');
      return;
    }
    playSound('accessGranted');
    setStatus('unlocking');
    window.setTimeout(() => onUnlocked(session), UNLOCK_ANIMATION_MS);
  }

  const unlocking = status === 'unlocking';

  return (
    <NightScene>
      <main className="access screen">
        <div className="access__lock">
          <Padlock size={96} wiggleKey={wiggle} open={unlocking} keyholeLight={unlocking} />
        </div>
        <h1 className="access__title serif">Zugangscode</h1>
        <p className="access__text">Gib den Code ein, um den Kalender zu öffnen.</p>
        <form className="access__form" onSubmit={handleSubmit}>
          <label htmlFor="access-code" className="visually-hidden">
            Zugangscode
          </label>
          <input
            id="access-code"
            className={`access__input ${status === 'wrong' ? 'access__input--wrong' : ''}`}
            type="password"
            inputMode="numeric"
            autoComplete="off"
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              if (status === 'wrong') setStatus('idle');
            }}
            placeholder="Code"
            disabled={unlocking}
            aria-invalid={status === 'wrong'}
          />
          <Button type="submit" fullWidth disabled={status === 'checking' || unlocking}>
            {status === 'checking' ? 'Prüfe …' : 'Öffnen'}
          </Button>
          <p className="access__error" role="alert">
            {status === 'wrong' ? 'Der Code passt nicht.' : ''}
          </p>
        </form>
      </main>
    </NightScene>
  );
}

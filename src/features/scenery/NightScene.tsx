import type { ReactNode } from 'react';
import { NightBackdrop } from './NightBackdrop.tsx';
import { Snowfall } from './Snowfall.tsx';
import './NightScene.css';

interface NightSceneProps {
  children: ReactNode;
  /** Exactly one screen high: the content has to fit, nothing scrolls. */
  fitScreen?: boolean;
}

/** Full-screen winter night with falling snow on top of the content. */
export function NightScene({ children, fitScreen = false }: NightSceneProps) {
  return (
    <div className={`night-scene ${fitScreen ? 'night-scene--fit' : ''}`}>
      <NightBackdrop />
      <div className="night-scene__content">{children}</div>
      <Snowfall />
    </div>
  );
}

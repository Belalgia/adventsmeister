import type { ReactNode } from 'react';
import { NightBackdrop } from './NightBackdrop.tsx';
import { Snowfall } from './Snowfall.tsx';
import './NightScene.css';

/** Full-screen winter night with falling snow on top of the content. */
export function NightScene({ children }: { children: ReactNode }) {
  return (
    <div className="night-scene">
      <NightBackdrop />
      <div className="night-scene__content">{children}</div>
      <Snowfall />
    </div>
  );
}

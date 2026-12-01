import type { ReactNode } from 'react';
import type { ArtName } from '../../domain/types.ts';
import { Bell, CandyCane, Candle, Gingerbread, Present, SantaHat, Snowman, Star, Tree } from './christmasArt.tsx';

export interface ArtEntry {
  /** What the picture shows, as the player would name it. */
  label: string;
  /** A spot that is hard to recognise up close, in canvas coordinates (zoom-out game). */
  focus: readonly [x: number, y: number];
  draw: () => ReactNode;
}

export const ART: Record<ArtName, ArtEntry> = {
  candyCane: { label: 'Zuckerstange', focus: [62, 50], draw: () => <CandyCane /> },
  snowman: { label: 'Schneemann', focus: [50, 76], draw: () => <Snowman /> },
  bell: { label: 'Glocke', focus: [70, 60], draw: () => <Bell /> },
  candle: { label: 'Kerze', focus: [50, 70], draw: () => <Candle /> },
  present: { label: 'Geschenk', focus: [30, 70], draw: () => <Present /> },
  tree: { label: 'Tannenbaum', focus: [70, 76], draw: () => <Tree /> },
  star: { label: 'Stern', focus: [50, 60], draw: () => <Star /> },
  santaHat: { label: 'Weihnachtsmütze', focus: [40, 56], draw: () => <SantaHat /> },
  gingerbread: { label: 'Lebkuchenmann', focus: [50, 60], draw: () => <Gingerbread /> },
};

export const ART_NAMES = Object.keys(ART) as ArtName[];

import type { KeyArt } from '../../../domain/types.ts';
import { ART } from '../../../ui/art/artCatalog.tsx';
import { ArtCanvas, Snowman } from '../../../ui/art/christmasArt.tsx';
import { ArrowGrid, Balances, CandleIllusion, CookiePlate, CubeNet, LampChain, Matchsticks, TriangleTree } from './riddleArt.tsx';
import { matchstickViewBox } from './riddleArtLayout.ts';

/** A clock face with hands at hours:minutes, mirrored left to right like in a mirror. */
function MirrorClock({ hours, minutes }: { hours: number; minutes: number }) {
  const hourAngle = ((hours % 12) + minutes / 60) * 30;
  const minuteAngle = minutes * 6;
  const hand = (angle: number, length: number) => {
    const radians = ((angle - 90) * Math.PI) / 180;
    return { x2: 50 + length * Math.cos(radians), y2: 50 + length * Math.sin(radians) };
  };
  return (
    <g transform="translate(100 0) scale(-1 1)">
      <circle cx="50" cy="50" r="44" fill="#EFE3C8" stroke="#E2B04A" strokeWidth="4" />
      {Array.from({ length: 12 }, (_, index) => {
        const number = index + 1;
        const radians = ((number * 30 - 90) * Math.PI) / 180;
        return (
          <text
            key={number}
            x={50 + 34 * Math.cos(radians)}
            y={50 + 34 * Math.sin(radians)}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="10"
            fontFamily="Georgia, serif"
            fill="#3A1E12"
          >
            {number}
          </text>
        );
      })}
      <line x1="50" y1="50" {...hand(hourAngle, 20)} stroke="#3A1E12" strokeWidth="4" strokeLinecap="round" />
      <line x1="50" y1="50" {...hand(minuteAngle, 30)} stroke="#A8262B" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="50" r="3" fill="#3A1E12" />
    </g>
  );
}

/** Draws the picture of a riddle or of an answer option. */
export function KeyArtView({ art, className }: { art: KeyArt; className?: string }) {
  switch (art.kind) {
    case 'closeUp':
      return (
        <ArtCanvas viewBox={art.viewBox} label="Nahaufnahme" className={className}>
          {ART[art.art].draw()}
        </ArtCanvas>
      );
    case 'snowman':
      return (
        <ArtCanvas label={art.silhouette ? 'Schatten' : 'Schneemann'} className={className}>
          <Snowman look={art.look} silhouette={art.silhouette} />
        </ArtCanvas>
      );
    case 'mirrorClock':
      return (
        <ArtCanvas label="Uhr im Spiegel" className={className}>
          <MirrorClock hours={art.hours} minutes={art.minutes} />
        </ArtCanvas>
      );
    case 'cookiePlate':
      return (
        <ArtCanvas label="Plätzchenteller" className={className}>
          <CookiePlate hearts={art.hearts} others={art.others} seed={art.seed} />
        </ArtCanvas>
      );
    case 'candleIllusion':
      return (
        <ArtCanvas label="Kerzen A und B" className={className}>
          <CandleIllusion />
        </ArtCanvas>
      );
    case 'matchsticks':
      return (
        <ArtCanvas viewBox={matchstickViewBox(art.equation)} label="Rechnung aus Streichhölzern" className={`${className ?? ''} entry-key__art--wide`}>
          <Matchsticks equation={art.equation} />
        </ArtCanvas>
      );
    case 'cubeNet':
      return (
        <ArtCanvas label="Würfelnetz" className={className}>
          <CubeNet faces={art.faces} />
        </ArtCanvas>
      );
    case 'triangleTree':
      return (
        <ArtCanvas label="Tannenbaum aus Dreiecken" className={className}>
          <TriangleTree />
        </ArtCanvas>
      );
    case 'lampChain':
      return (
        <ArtCanvas viewBox="0 24 100 32" label="Lichterkette" className={`${className ?? ''} entry-key__art--chain`}>
          <LampChain lamps={art.lamps} />
        </ArtCanvas>
      );
    case 'arrowGrid':
      return (
        <ArtCanvas label="Raster mit Startfeld" className={className}>
          <ArrowGrid size={art.size} start={art.start} />
        </ArtCanvas>
      );
    case 'balances':
      return (
        <ArtCanvas label="Waagen im Gleichgewicht" className={className}>
          <Balances scales={art.scales} />
        </ArtCanvas>
      );
  }
}

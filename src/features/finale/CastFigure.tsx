import type { Activity, FigureLook } from './finaleCast.ts';

const SKIN = '#F1C9A5';
const OUTLINE = '#2A1810';
const BOOTS = '#3A1E12';

/** Proportions of the drawing: the viewBox is 60 wide and 100 high, the feet stand at y = 96. */
export const FIGURE_ASPECT = 100 / 60;
export const FEET_FROM_BOTTOM = 4 / 100;

interface CastFigureProps {
  look: FigureLook;
  activity: Activity;
  width: number;
}

/** One figure of the celebration, drawn as a small SVG. The waving arm turns at the shoulder. */
export function CastFigure({ look, activity, width }: CastFigureProps) {
  const waving = activity === 'wave';
  const asleep = activity === 'sleep';

  return (
    <svg
      className={`cast-figure cast-figure--${activity}`}
      width={width}
      height={Math.round(width * FIGURE_ASPECT)}
      viewBox="0 0 60 100"
      aria-hidden="true"
    >
      {/* The shadow stays on the snow: only the body inside the group jumps or sways. */}
      <ellipse className="cast-figure__shadow" cx="30" cy="97" rx="15" ry="2.4" fill="rgba(0, 0, 0, 0.22)" />
      <g className="cast-figure__body">
        <rect x="18" y="50" width="24" height="34" rx="9" fill={look.body} />
        <rect x="18" y="70" width="24" height="5" fill={look.belt} />
        <path d="M24 84 L24 96 M36 84 L36 96" stroke={BOOTS} strokeWidth="5" strokeLinecap="round" />

        {waving ? (
          <g className="cast-figure__waving-arm">
            <path d="M40 56 L52 40" stroke={look.body} strokeWidth="6" strokeLinecap="round" />
            <circle cx="53" cy="38" r="3.6" fill={SKIN} />
          </g>
        ) : (
          <g>
            <path d="M40 56 L47 74" stroke={look.body} strokeWidth="6" strokeLinecap="round" />
            <circle cx="47.5" cy="76" r="3.6" fill={SKIN} />
          </g>
        )}
        <path d="M20 56 L13 74" stroke={look.body} strokeWidth="6" strokeLinecap="round" />
        <circle cx="12.5" cy="76" r="3.6" fill={SKIN} />
        {activity === 'cookie' ? <circle cx="12" cy="72" r="5" fill="#B86B32" /> : null}

        <circle cx="30" cy="38" r="12" fill={SKIN} />
        {look.beard ? <path d="M18 40 Q30 64 42 40 Q30 48 18 40 Z" fill="#FFFFFF" /> : null}
        {asleep ? (
          <>
            <path d="M23.5 36 L27.5 36 M32.5 36 L36.5 36" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
            <text className="cast-figure__snore" x="44" y="22" fontSize="10" fontWeight="700" fill="#A9C6E8">
              Zz
            </text>
          </>
        ) : (
          <>
            <circle cx="25.5" cy="36" r="1.5" fill={OUTLINE} />
            <circle cx="34.5" cy="36" r="1.5" fill={OUTLINE} />
          </>
        )}
        <path d="M25 42 Q30 46 35 42" stroke={OUTLINE} strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <circle cx="30" cy="39.5" r="1.8" fill={look.nose} />

        {look.headwear === 'pointy' ? (
          <>
            <path d="M17 31 L30 6 L43 31 Z" fill={look.hat} />
            <circle cx="30" cy="6" r="3" fill="#FFFFFF" />
          </>
        ) : (
          <>
            <rect x="17" y="27" width="26" height="4" fill={look.hat} />
            <rect x="21" y="10" width="18" height="18" fill={look.hat} />
            <rect x="21" y="23" width="18" height="3" fill="#A8262B" />
          </>
        )}
        {look.ears ? (
          <>
            <path d="M18 36 L8 30 L19 41 Z" fill="#8DBF5A" />
            <path d="M42 36 L52 30 L41 41 Z" fill="#8DBF5A" />
          </>
        ) : null}
      </g>
    </svg>
  );
}

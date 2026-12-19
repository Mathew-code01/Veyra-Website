import type { ReactNode } from 'react';

type Palette = {
  wallTop: string;
  wallBottom: string;
  accent: string;
  skin: string;
  skinShade: string;
  hair: string;
  shirt: string;
  shirtFold: string;
};

const PALETTES: Record<'interviewer' | 'candidate', Palette> = {
  interviewer: {
    wallTop: '#1B254B',
    wallBottom: '#101733',
    accent: '#6B4FE0',
    skin: '#DDB08D',
    skinShade: '#C18D68',
    hair: '#221E2B',
    shirt: '#344573',
    shirtFold: '#263459',
  },
  candidate: {
    wallTop: '#24204A',
    wallBottom: '#12132D',
    accent: '#34B57E',
    skin: '#8F6041',
    skinShade: '#70482F',
    hair: '#19141F',
    shirt: '#E7E9F5',
    shirtFold: '#C9CEE3',
  },
};

/**
 * Editorial, studio-lit SVG portrait for the illustrative call tiles.
 * Keeps participants unmistakably illustrative (never fabricated webcam footage)
 * while adding architectural interior lighting, depth, and realistic call framing.
 */
export function IllustratedPerson({
  role,
  speaking,
}: {
  role: 'interviewer' | 'candidate';
  speaking: boolean;
}) {
  const p = PALETTES[role];
  const id = `studio-person-${role}`;

  const environment: ReactNode =
    role === 'interviewer' ? (
      <>
        {/* Soft architectural wall panelling & warm lamp rim */}
        <rect x="18" y="20" width="94" height="196" rx="4" fill="#FFFFFF" opacity="0.035" />
        <rect x="28" y="42" width="74" height="4" rx="2" fill="#FFFFFF" opacity="0.12" />
        <rect x="28" y="92" width="74" height="4" rx="2" fill="#FFFFFF" opacity="0.12" />
        {[34, 46, 56, 70, 82].map((x, idx) => (
          <rect
            key={x}
            x={x}
            y={idx % 2 ? 56 : 52}
            width={idx % 2 ? 7 : 9}
            height={idx % 2 ? 32 : 36}
            rx="1.5"
            fill={idx % 2 ? '#9A85F5' : '#6FA4E8'}
            opacity="0.28"
          />
        ))}
        {/* Soft studio key light */}
        <circle cx="272" cy="54" r="56" fill="#FFDFA8" opacity="0.14" />
        <circle cx="272" cy="54" r="18" fill="#FFECC8" opacity="0.2" />
      </>
    ) : (
      <>
        {/* Evening window frame & ambient glow */}
        <rect x="218" y="22" width="80" height="106" rx="5" fill="#B8CDFF" opacity="0.11" />
        <path d="M258 22v106M218 75h80" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.5" />
        {/* Desk plant silhouette */}
        <path
          d="M40 198c-5-26 6-52 24-66-3 28-9 48-24 66zm14 0c5-25 19-42 38-50-7 25-19 41-38 50z"
          fill="#49A886"
          opacity="0.46"
        />
        {/* Subtle monitor light spill */}
        <ellipse cx="160" cy="238" rx="120" ry="26" fill="#9A85F5" opacity="0.16" />
      </>
    );

  return (
    <svg
      viewBox="0 0 320 240"
      role="img"
      aria-label={
        role === 'interviewer'
          ? 'Illustrated interviewer on a video call'
          : 'Illustrated candidate on a video call'
      }
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.wallTop} />
          <stop offset="1" stopColor={p.wallBottom} />
        </linearGradient>
        <radialGradient id={`${id}-rim`} cx="0.5" cy="0.32" r="0.65">
          <stop offset="0" stopColor={p.accent} stopOpacity="0.24" />
          <stop offset="1" stopColor={p.accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-vignette`} cx="0.5" cy="0.45" r="0.7">
          <stop offset="0.5" stopColor="#070B1E" stopOpacity="0" />
          <stop offset="1" stopColor="#070B1E" stopOpacity="0.45" />
        </radialGradient>
      </defs>

      <rect width="320" height="240" fill={`url(#${id}-bg)`} />
      <rect width="320" height="240" fill={`url(#${id}-rim)`} />
      {environment}

      <g className={speaking ? 'demo-bob' : undefined} style={{ transformOrigin: '160px 190px' }}>
        {/* Shoulders & tailored collar */}
        <path d="M44 240c10-50 62-66 116-66s106 16 116 66z" fill={p.shirt} />
        <path d="M44 240c10-50 62-66 116-66v66z" fill={p.shirtFold} opacity="0.42" />
        <path
          d="M138 175l22 18 22-18"
          fill="none"
          stroke={p.shirtFold}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Neck & subtle chin shadow */}
        <rect x="145" y="138" width="30" height="42" rx="13" fill={p.skinShade} />

        {/* Head & facial contour */}
        <ellipse cx="160" cy="106" rx="35" ry="43" fill={p.skin} />
        <path
          d="M125 106c0 24 16 43 35 43-8-10-12-26-12-43s4-33 12-43c-19 0-35 19-35 43z"
          fill={p.skinShade}
          opacity="0.22"
        />

        {/* Hair */}
        {role === 'interviewer' ? (
          <path
            d="M123 102c-3-36 19-54 39-54 22 0 40 16 35 54-7-17-19-26-37-26-17 0-29 9-37 26z"
            fill={p.hair}
          />
        ) : (
          <path
            d="M122 104c-2-37 18-56 38-56 21 0 41 19 38 56-6-18-17-29-38-29-20 0-32 11-38 29z"
            fill={p.hair}
          />
        )}

        {/* Crisp over-ear headset / mic boom for realistic call presence */}
        {role === 'candidate' && (
          <g>
            <path
              d="M123 104c0-29 17-48 37-48s37 19 37 48"
              fill="none"
              stroke="#9A85F5"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <rect x="118" y="96" width="8" height="22" rx="4" fill="#B9A9FF" />
            <rect x="194" y="96" width="8" height="22" rx="4" fill="#B9A9FF" />
            <path
              d="M196 114c-6 12-16 17-26 18"
              fill="none"
              stroke="#C9BEFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>

      <rect width="320" height="240" fill={`url(#${id}-vignette)`} />
    </svg>
  );
}

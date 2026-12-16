import type { ReactNode } from 'react';

type Palette = {
  wallA: string;
  wallB: string;
  skin: string;
  skinShade: string;
  hair: string;
  top: string;
  topShade: string;
};

const PALETTES: Record<'interviewer' | 'candidate', Palette> = {
  interviewer: {
    wallA: '#243055',
    wallB: '#131a38',
    skin: '#e0b08c',
    skinShade: '#c4906c',
    hair: '#2a2430',
    top: '#3b4a7a',
    topShade: '#2c3963',
  },
  candidate: {
    wallA: '#2f2a5c',
    wallB: '#16142f',
    skin: '#8a5a3c',
    skinShade: '#6e452c',
    hair: '#17121a',
    top: '#e9e6f7',
    topShade: '#cbc6e6',
  },
};

/**
 * Purpose-built illustration for the demo video tiles. Deliberately faceless
 * and flat: it reads as "a person on a call" without pretending to be footage
 * or a real individual. `speaking` only toggles a small CSS head movement.
 */
export function IllustratedPerson({
  role,
  speaking,
}: {
  role: 'interviewer' | 'candidate';
  speaking: boolean;
}) {
  const p = PALETTES[role];
  const id = `person-${role}`;
  const room: ReactNode =
    role === 'interviewer' ? (
      <>
        {/* shelves */}
        <rect x="22" y="38" width="86" height="5" rx="2" fill="#ffffff" opacity=".1" />
        <rect x="22" y="86" width="86" height="5" rx="2" fill="#ffffff" opacity=".1" />
        {[26, 38, 47, 62, 74, 88].map((x, i) => (
          <rect key={x} x={x} y={i % 2 ? 54 : 50} width={i % 2 ? 7 : 9} height={i % 2 ? 32 : 36} rx="1.5" fill={i % 3 ? '#9a85f5' : '#7ba6e8'} opacity=".28" />
        ))}
        <circle cx="262" cy="52" r="34" fill="#ffd9a0" opacity=".16" />
      </>
    ) : (
      <>
        {/* window light + plant */}
        <rect x="214" y="22" width="76" height="92" rx="4" fill="#bcd0ff" opacity=".13" />
        <path d="M252 22v92M214 68h76" stroke="#ffffff" strokeOpacity=".14" strokeWidth="2" />
        <path d="M44 176c-6-26 4-48 22-60-2 26-8 44-22 60zm14 0c4-24 18-40 38-46-6 24-18 38-38 46z" fill="#4fa886" opacity=".5" />
      </>
    );

  return (
    <svg viewBox="0 0 320 240" role="img" aria-label={role === 'interviewer' ? 'Illustrated interviewer on a video call' : 'Illustrated candidate on a video call'} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.wallA} />
          <stop offset="1" stopColor={p.wallB} />
        </linearGradient>
        <radialGradient id={`${id}-light`} cx=".3" cy=".2" r=".8">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="240" fill={`url(#${id}-wall)`} />
      {room}
      <g className={speaking ? 'demo-bob' : undefined} style={{ transformOrigin: '160px 190px' }}>
        <path d="M34 240c8-52 70-70 126-70s118 18 126 70z" fill={p.top} />
        <path d="M34 240c8-52 70-70 126-70v70z" fill={p.topShade} opacity=".55" />
        <rect x="143" y="132" width="34" height="46" rx="14" fill={p.skinShade} />
        <ellipse cx="160" cy="104" rx="39" ry="47" fill={p.skin} />
        <path d="M121 100c-4-40 22-58 42-58 24 0 44 18 38 58-6-18-18-28-40-28-18 0-32 10-40 28z" fill={p.hair} />
        <path d="M148 168l12 16 12-16" fill="none" stroke={p.skinShade} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        {role === 'candidate' && (
          <path d="M119 104c0-30 18-50 41-50s41 20 41 50" fill="none" stroke="#9a85f5" strokeWidth="4" strokeLinecap="round" opacity=".9" />
        )}
      </g>
      <rect width="320" height="240" fill={`url(#${id}-light)`} />
    </svg>
  );
}

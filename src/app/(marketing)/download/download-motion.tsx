'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/* ------------------------------------------------------------------ */
/*  Shared motion helpers for the Download page.                      */
/*  Everything here renders the same DOM on server and client so      */
/*  hydration stays stable; reduced-motion only removes movement.     */
/* ------------------------------------------------------------------ */

const dust = [
  { x: '7%', y: '24%', s: 3, d: 0 },
  { x: '16%', y: '68%', s: 2, d: 1.2 },
  { x: '28%', y: '14%', s: 2, d: 2.1 },
  { x: '44%', y: '82%', s: 3, d: 0.6 },
  { x: '58%', y: '10%', s: 2, d: 1.8 },
  { x: '71%', y: '74%', s: 3, d: 2.6 },
  { x: '83%', y: '30%', s: 2, d: 0.9 },
  { x: '92%', y: '58%', s: 3, d: 1.5 },
  { x: '64%', y: '42%', s: 2, d: 3.1 },
  { x: '36%', y: '50%', s: 2, d: 2.4 },
];

/** Drifting violet light + a faint grid. Place inside a `relative overflow-hidden` parent. */
export function Aurora() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -right-32 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,120,241,0.34),transparent_68%)] blur-2xl"
        animate={reduce ? undefined : { x: [0, -50, 20, 0], y: [0, 40, -10, 0], scale: [1, 1.12, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-52 -left-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(91,64,212,0.34),transparent_68%)] blur-2xl"
        animate={reduce ? undefined : { x: [0, 60, -20, 0], y: [0, -30, 20, 0], scale: [1, 0.94, 1.1, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute left-1/3 top-1/4 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle_at_center,rgba(198,189,251,0.14),transparent_70%)] blur-xl"
        animate={reduce ? undefined : { x: [0, 30, -30, 0], y: [0, -20, 30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
      {dust.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[#C6BDFB]"
          style={{ left: p.x, top: p.y, width: p.s, height: p.s }}
          initial={{ opacity: 0.25 }}
          animate={reduce ? undefined : { opacity: [0.15, 0.9, 0.15], y: [0, -14, 0] }}
          transition={{ duration: 5 + (i % 4), repeat: Infinity, ease: 'easeInOut', delay: p.d }}
        />
      ))}
    </div>
  );
}

/** A slow, endless ticker. Pauses for reduced-motion users. */
export function Marquee({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const row = (suffix: string) => (
    <div className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={suffix === 'b' ? true : undefined}>
      {items.map((item) => (
        <span key={`${suffix}-${item}`} className="flex items-center gap-10 whitespace-nowrap text-sm font-medium text-[#C5CCDF]">
          {item}
          <span className="h-1 w-1 rounded-full bg-[#8B78F1]" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        className="flex w-max"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 38, ease: 'linear', repeat: Infinity }}
      >
        {row('a')}
        {row('b')}
      </motion.div>
    </div>
  );
}

/** Card with a soft light that follows the pointer. */
export function SpotlightCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }}
      className={`group relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(139,120,241,0.16), transparent 62%)' }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/** A soft pulsing ring, used to point at the button a person should press. */
export function PulseRing({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-xl border-2 border-[#8B78F1] ${className}`}
      initial={{ opacity: 0.9, scale: 1 }}
      animate={reduce ? undefined : { opacity: [0.9, 0, 0.9], scale: [1, 1.18, 1] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
    />
  );
}

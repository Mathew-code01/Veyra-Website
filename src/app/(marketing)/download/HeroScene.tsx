'use client';

import Image from 'next/image';
import { LockKeyhole, Mic, Sparkles } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { PointerEvent } from 'react';
import { AnimatedWaveform } from '@/components/marketing/motion-primitives';

const badges = [
  { src: '/brand/platforms/windows.svg', label: 'Windows', pos: '-right-2 top-6 sm:-right-8', delay: 0.2, depth: 90 },
  { src: '/brand/platforms/apple.svg', label: 'macOS', pos: '-left-2 top-1/2 sm:-left-9', delay: 1.1, depth: 110 },
  { src: '/brand/platforms/linux.svg', label: 'Linux', pos: 'right-6 -bottom-6 sm:right-14', delay: 2, depth: 70 },
];

export function HeroScene() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 110, damping: 16, mass: 0.5 });
  const sy = useSpring(py, { stiffness: 110, damping: 16, mass: 0.5 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-11, 11]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const glowX = useTransform(sx, [-0.5, 0.5], ['15%', '85%']);
  const glowY = useTransform(sy, [-0.5, 0.5], ['10%', '90%']);
  const glare = useMotionTemplate`radial-gradient(520px circle at ${glowX} ${glowY}, rgba(255,255,255,0.22), transparent 46%)`;

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    px.set(0);
    py.set(0);
  }

  const float = (distance: number, duration: number, delay = 0) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: { duration, repeat: Infinity, ease: 'easeInOut' as const, delay },
        };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto w-full max-w-[720px] [perspective:1400px]"
    >
      {/* ground shadow */}
      <div aria-hidden="true" className="absolute inset-x-10 -bottom-10 h-16 rounded-[100%] bg-[#6B4FE0]/40 blur-3xl" />

      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative">
        <motion.div
          style={{ transformStyle: 'preserve-3d' }}
          animate={reduce ? undefined : { rotateY: [-2.5, 2.5, -2.5], rotateX: [1.5, -1, 1.5] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          {/* outline frame sits behind the window */}
          <div aria-hidden="true" className="absolute -inset-4 rounded-[30px] border border-white/10 sm:-inset-6" style={{ transform: 'translateZ(-40px)' }} />

          {/* app window */}
          <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#F7F8FC] p-2 shadow-[0_40px_120px_rgba(5,8,24,0.55)] sm:rounded-[20px] sm:p-3">
            <div className="flex items-center justify-between border-b border-[#E4E7F0] px-3 pb-2.5 pt-1 sm:px-4">
              <div className="flex items-center gap-2">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#FF6B6B]" />
                  <span className="h-2 w-2 rounded-full bg-[#FFC145]" />
                  <span className="h-2 w-2 rounded-full bg-[#3DD68C]" />
                </span>
                <span className="ml-2 text-[11px] font-semibold text-[#202B48]">VEYRA · Desktop workspace</span>
              </div>
              <span className="rounded-full border border-[#E4E7F0] bg-white px-2.5 py-1 text-[10px] font-medium text-[#596580]">Product preview</span>
            </div>
            <Image
              src="/images/desktop/dashboard-overview.png"
              alt="VEYRA Desktop workspace showing the overview, practice setup and user-controlled Live Copilot"
              width={1280}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="h-auto w-full rounded-b-lg"
            />
            <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: glare }} />
          </div>

          {/* floating glass cards, each on its own depth layer */}
          <motion.div
            style={{ z: 120 }}
            {...float(9, 6)}
            className="absolute -left-3 -top-7 flex items-center gap-3 rounded-2xl border border-white/20 bg-[#151F40]/85 p-3.5 shadow-2xl backdrop-blur-xl sm:-left-10 sm:top-8"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#6B4FE0] text-white">
              <Mic aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="block">
              <span className="flex items-center gap-2 text-xs font-semibold text-white">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/70 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                </span>
                Live Copilot
              </span>
              <AnimatedWaveform />
            </span>
          </motion.div>

          <motion.div
            style={{ z: 100 }}
            {...float(11, 7.5, 0.8)}
            className="absolute -bottom-7 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#151F40]/90 p-3.5 shadow-2xl backdrop-blur-xl sm:left-auto sm:right-[-26px] sm:max-w-[300px]"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-[#C6BDFB]">
              <LockKeyhole aria-hidden="true" className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-xs font-semibold text-white">You stay in control</span>
              <span className="mt-0.5 block text-[11px] leading-4 text-[#C5CCDF]">Capture starts only when you choose.</span>
            </span>
          </motion.div>

          <motion.div
            style={{ z: 80 }}
            {...float(8, 8.5, 1.6)}
            className="absolute -right-3 top-1/3 hidden items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-3 shadow-2xl backdrop-blur-xl lg:flex"
          >
            <Sparkles aria-hidden="true" className="h-4 w-4 text-[#C6BDFB]" />
            <span className="text-xs font-semibold text-white">Practice Studio</span>
          </motion.div>

          {/* platform badges */}
          {badges.map((badge) => (
            <motion.div
              key={badge.label}
              style={{ z: badge.depth }}
              {...float(10, 6.5, badge.delay)}
              className={`absolute ${badge.pos} grid h-12 w-12 place-items-center rounded-2xl border border-white/25 bg-gradient-to-br from-white/25 to-white/5 shadow-[0_18px_40px_rgba(5,8,24,0.45)] backdrop-blur-xl sm:h-14 sm:w-14`}
              title={badge.label}
            >
              <Image src={badge.src} alt={badge.label} width={28} height={28} className="h-6 w-6 object-contain brightness-0 invert sm:h-7 sm:w-7" />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

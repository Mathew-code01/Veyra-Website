'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  FileText,
  MicOff,
  Monitor,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Eyebrow } from '@/components/marketing/section-heading';
import { ClipLine, StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';
import { MOTION } from '@/lib/motion';

const EASE = MOTION.ease.out;

const HERO_PILLS = [
  { icon: Monitor, label: 'Windows · macOS · Linux' },
  { icon: Cpu, label: 'Cloud · BYOK · Local AI' },
  { icon: MicOff, label: 'Capture off by default' },
];

const HERO_CARDS = [
  {
    icon: Sparkles,
    title: 'Practice Studio',
    body: 'Rehearse Behavioural, Technical, Case Study, or Mixed rounds with structured feedback grounded in your CV.',
    href: '/features#practice-studio',
  },
  {
    icon: FileText,
    title: 'Document & CV Context',
    body: 'Import your CV, projects, and target role notes so every suggestion starts from your real experience.',
    href: '/features#privacy-controls',
  },
  {
    icon: ShieldCheck,
    title: 'Flexible AI Modes',
    body: 'Use a standalone VEYRA subscription, pay-as-you-go credits, your own API key, or local models on your device.',
    href: '/ai-configuration',
  },
];

export function HeroSection() {
  const reduceMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 140, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 140, damping: 24 });
  const overlayX = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const overlayY = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 7);
    rotateX.set(py * -5.5);
    overlayX.set(px * -14);
    overlayY.set(py * -10);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
    overlayX.set(0);
    overlayY.set(0);
  };

  // A staged entrance: copy resolves first, then the captured workspace,
  // then the Live Copilot layer docks in, then the status/context chips land.
  // Hidden state is identical on the server and client so hydration stays stable;
  // reduced motion only collapses the transition, it never changes the markup.
  // Copy is never opacity-gated: it shifts a few pixels but stays visible from
  // the first paint, so no-JS and slow-JS readers still get the message.
  const copyRise = (delay: number, y = 12): Variants => ({
    hidden: { y },
    show: {
      y: 0,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.55, delay, ease: EASE },
    },
  });

  const rise = (delay: number, y = 18): Variants => ({
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: reduceMotion
        ? { duration: 0 }
        : { duration: 0.6, delay, ease: EASE },
    },
  });

  const dock: Variants = {
    hidden: { opacity: 0, scale: 0.96 },
    show: {
      opacity: 1,
      scale: 1,
      transition: reduceMotion
        ? { duration: 0 }
        : { type: 'spring', stiffness: 140, damping: 20, delay: 0.72 },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#FBFAFF] pb-16 pt-24 sm:pt-28 min-[900px]:pb-24 min-[900px]:pt-32">
      {/* Architectural, token-based ground: hairline grid + restrained indigo glow.
          Decorative only — never intercepts pointer or assistive-tech focus. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(107,79,224,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(107,79,224,0.065) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 65% at 58% 22%, #000 8%, transparent 78%)',
            maskImage:
              'radial-gradient(ellipse 75% 65% at 58% 22%, #000 8%, transparent 78%)',
          }}
        />
        <div className="absolute left-1/2 top-[-300px] h-[600px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.10),transparent_70%)]" />
        <div className="absolute left-5 top-8 h-9 w-9 border-l border-t border-[#6B4FE0]/25 min-[700px]:left-12" />
        <div className="absolute right-5 top-8 h-9 w-9 border-r border-t border-[#6B4FE0]/25 min-[700px]:right-12" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid items-center gap-10 min-[900px]:grid-cols-2 min-[900px]:gap-12">
          <div className="mx-auto max-w-[560px] text-center min-[900px]:mx-0 min-[900px]:text-left">
            <motion.div initial="hidden" animate="show" variants={copyRise(0.04)}>
              <Eyebrow>01 / Desktop interview copilot</Eyebrow>
            </motion.div>

            <h1 className="mt-5 text-balance text-[38px] font-bold leading-[1.08] tracking-tight text-veyra-navy min-[700px]:text-[48px] min-[900px]:text-[42px] min-[1024px]:text-[48px] min-[1280px]:text-[54px]">
              <ClipLine delay={80}>Your Privacy-First</ClipLine>
              <ClipLine
                delay={180}
                className="bg-gradient-to-r from-[#6B4FE0] to-[#5638C4] bg-clip-text text-transparent"
              >
                AI Interview Copilot
              </ClipLine>
            </h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={copyRise(0.2)}
              className="mx-auto mt-5 max-w-[530px] text-[16px] leading-[1.65] text-[#3B4766] min-[700px]:text-[18px] min-[900px]:mx-0"
            >
              Prepare with your own CV and STAR stories, then get optional, labelled guidance
              during supported sessions in VEYRA Desktop. Capture stays off until you start it.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={copyRise(0.28)}
              className="mt-8 flex flex-col items-center justify-center gap-3 min-[560px]:flex-row min-[900px]:justify-start"
            >
              <Link href="/download" className="w-full min-[560px]:w-auto">
                <Button
                  size="lg"
                  className="h-12 w-full rounded-[12px] bg-veyra-indigo px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(107,79,224,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#5638C4] hover:shadow-[0_14px_30px_rgba(107,79,224,0.34)] active:translate-y-0 min-[560px]:w-auto"
                >
                  Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/live-copilot" className="w-full min-[560px]:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 w-full rounded-[12px] border-border bg-white px-6 text-[15px] font-semibold text-veyra-navy shadow-sm transition-all hover:-translate-y-0.5 hover:border-veyra-indigo hover:text-veyra-indigo min-[560px]:w-auto"
                >
                  <Play aria-hidden="true" className="h-4 w-4 fill-current text-veyra-indigo" />
                  Explore Live Copilot
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={copyRise(0.36)}
              className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 min-[900px]:justify-start"
            >
              {HERO_PILLS.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 text-xs font-medium text-[#59627b]">
                  <Icon aria-hidden="true" className="h-3.5 w-3.5 text-veyra-indigo" />{label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Layered, staged product reveal using captured VEYRA Desktop screens. */}
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            className="relative mx-auto w-full max-w-[760px] [perspective:1600px]"
          >
            <motion.div
              style={{ rotateX, rotateY }}
              className="relative [transform-style:preserve-3d] will-change-transform"
            >
              <motion.div initial="hidden" animate="show" variants={rise(0.48)}>
              <div className="relative rounded-[18px] border border-[#e2def2] bg-white p-2 shadow-[0_28px_70px_rgba(15,27,61,0.14)] min-[900px]:p-3">
                <div className="flex items-center justify-between px-2 pb-2 pt-1 min-[900px]:px-3">
                  <span aria-hidden="true" className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-sm bg-[#CBD5E1]" />
                    <span className="h-1.5 w-1.5 rounded-sm bg-[#CBD5E1]" />
                    <span className="h-1.5 w-1.5 rounded-sm bg-[#CBD5E1]" />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9AA1B8]">
                    VEYRA Desktop · Workspace
                  </span>
                </div>
                <div className="overflow-hidden rounded-[12px] border border-[#e6e8f0] bg-[#F7F8FC]">
                  <Image
                    src="/images/desktop/dashboard-overview.png"
                    alt="Captured VEYRA Desktop workspace with dashboard, Live Copilot and Practice Studio controls"
                    width={1440}
                    height={960}
                    priority
                    unoptimized
                    className="h-auto w-full object-top"
                  />
                </div>
              </div>
            </motion.div>

            {/* Context rail lands before the overlay so the reveal reads left-to-right. */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={rise(0.62, 10)}
              aria-hidden="true"
              className="absolute -top-4 left-12 hidden rounded-[10px] border border-border bg-white px-3 py-2 shadow-[0_12px_28px_rgba(15,27,61,0.12)] min-[700px]:block"
            >
              <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">
                Context ready
              </span>
              <span className="mt-0.5 block text-xs font-medium text-veyra-navy">
                CV · STAR stories · Role notes
              </span>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={dock}
              style={{ x: overlayX, y: overlayY }}
              className="absolute -bottom-7 right-3 w-[42%] overflow-hidden rounded-[12px] border border-white bg-white shadow-[0_18px_44px_rgba(15,27,61,0.22)] min-[560px]:right-5 min-[900px]:-right-5 min-[900px]:bottom-[-28px] min-[900px]:w-[39%]"
            >
              <Image
                src="/images/desktop/live-copilot-overlay.png"
                alt="Captured VEYRA Live Copilot overlay showing microphone and screen capture off with manual question input"
                width={420}
                height={480}
                priority
                unoptimized
                className="h-auto w-full"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={rise(1.02, 8)}
              aria-hidden="true"
              className="absolute -bottom-7 left-4 hidden items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-[11px] font-semibold text-[#3B4766] shadow-[0_10px_26px_rgba(15,27,61,0.12)] min-[700px]:inline-flex"
            >
              <MicOff className="h-3.5 w-3.5 text-veyra-indigo" />
              Mic off · Screen off · 00:00
            </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Three-card feature row directly below the showcase. */}
        <StaggerGrid className="mt-14 grid gap-5 min-[768px]:grid-cols-3 min-[900px]:mt-20">
          {HERO_CARDS.map(({ icon: Icon, title, body, href }) => (
            <StaggerCard key={title}>
              <Link
                href={href}
                className="group flex h-full flex-col justify-between rounded-[16px] border border-border bg-white p-6 transition-all duration-150 hover:border-veyra-indigo/50 hover:shadow-[0_12px_32px_rgba(15,27,61,0.08)]"
              >
                <div>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[10px] border border-border bg-[#F7F8FC] text-veyra-indigo transition-colors group-hover:border-veyra-indigo/30 group-hover:bg-veyra-indigo-soft">
                    <Icon aria-hidden="true" className="h-5 w-5 transition-transform group-hover:scale-110" />
                  </div>
                  <h3 className="text-[18px] font-semibold text-veyra-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#3B4766]">{body}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-veyra-navy transition-colors group-hover:text-veyra-indigo">
                  Learn more <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

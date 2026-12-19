'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Cpu,
  FileText,
  MicOff,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AppleBrandMark,
  GitHubBrandMark,
  GoogleBrandMark,
  LinuxBrandMark,
  WindowsBrandMark,
} from '@/components/marketing/brand-marks';
import { StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';
import { MOTION } from '@/lib/motion';

const EASE = MOTION.ease.out;

const HERO_PILLS = [
  { icon: Cpu, label: 'Cloud · BYOK · Local AI' },
  { icon: MicOff, label: 'Capture off by default' },
  { icon: ShieldCheck, label: 'Context you choose' },
];

const HERO_CARDS = [
  {
    icon: Sparkles,
    title: 'Practice Studio',
    body: 'Rehearse behavioural, technical, coding and case-study rounds with structured feedback grounded in your own experience.',
    href: '/features#practice-studio',
  },
  {
    icon: FileText,
    title: 'Your documents, your context',
    body: 'Bring your CV, project evidence and role notes into one workspace. Choose what is available to each session.',
    href: '/features#privacy-controls',
  },
  {
    icon: ShieldCheck,
    title: 'AI on your terms',
    body: 'Choose VEYRA-hosted AI, usage credits, your own supported provider key or compatible local models.',
    href: '/ai-configuration',
  },
];

export function HeroSection() {
  const reduceMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 120, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 120, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'center center'],
  });
  const scrollPitch = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [3.2, 0]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0.98, 1]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 2.8);
    rotateX.set(py * -2.2);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const copyRise = (delay: number, y = 12): Variants => ({
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.58, delay, ease: EASE },
    },
  });

  const tileReveal = (delay: number, rotate: number, x = 0): Variants => ({
    hidden: { opacity: 0, y: 14, x, rotate: rotate * 0.6, scale: 0.94 },
    show: {
      opacity: 1,
      y: 0,
      x: 0,
      rotate,
      scale: 1,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.65, delay, ease: EASE },
    },
  });

  const reveal: Variants = {
    hidden: { opacity: 0, y: 24, scale: 0.985, filter: 'blur(4px)' },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: reduceMotion
        ? { duration: 0 }
        : { duration: 0.85, delay: 0.28, ease: EASE },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#FBFAFF] pb-16 pt-24 sm:pb-20 sm:pt-28 min-[900px]:pb-24 min-[900px]:pt-32">
      {/* Architectural grid + restrained indigo lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(107,79,224,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(107,79,224,0.055) 1px, transparent 1px)',
            backgroundSize: '76px 76px',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 68% at 50% 18%, #000 6%, transparent 78%)',
            maskImage: 'radial-gradient(ellipse 80% 68% at 50% 18%, #000 6%, transparent 78%)',
          }}
        />
        <div className="absolute left-1/2 top-[-24rem] h-[52rem] w-[76rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.13),transparent_68%)]" />
      </div>

      <div className="relative mx-auto max-w-[1340px] px-5 min-[700px]:px-10 min-[1200px]:px-12">
        {/* Centered Headline Block with Verified Flanking Brand / Platform Tiles */}
        <div className="relative mx-auto max-w-[1220px]">
          {/* Upper-left verified Desktop OS tiles (Windows · macOS · Linux) */}
          <div
            aria-label="Supported desktop operating systems"
            className="pointer-events-none absolute left-0 top-6 hidden w-[210px] select-none min-[1140px]:block"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 210 280"
              className="absolute inset-0 h-full w-full opacity-45"
              fill="none"
            >
              <path
                d="M118 42C162 56 178 106 164 148C149 194 94 218 134 252"
                stroke="#C6B9F7"
                strokeDasharray="4 5"
                strokeWidth="1.2"
              />
            </svg>

            <motion.div
              initial="hidden"
              animate="show"
              variants={tileReveal(0.22, -7, -14)}
              whileHover={reduceMotion ? undefined : { y: -4, rotate: -3 }}
              className="pointer-events-auto relative ml-4 flex w-fit items-center gap-2.5 rounded-2xl border border-[#E2DDF6] bg-white/95 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(24,25,68,0.08)] backdrop-blur-sm"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#EDF5FD]">
                <WindowsBrandMark className="h-5 w-5" />
              </span>
              <span className="pr-1 text-left">
                <span className="block text-[11px] font-bold text-[#101936]">Windows</span>
                <span className="block text-[9px] font-medium text-[#6B7694]">NSIS · Portable</span>
              </span>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={tileReveal(0.32, 4, -10)}
              whileHover={reduceMotion ? undefined : { y: -4, rotate: 1 }}
              className="pointer-events-auto relative ml-20 mt-7 flex w-fit items-center gap-2.5 rounded-2xl border border-[#E2DDF6] bg-white/95 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(24,25,68,0.08)] backdrop-blur-sm"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F4F5F9]">
                <AppleBrandMark className="h-5 w-5" />
              </span>
              <span className="pr-1 text-left">
                <span className="block text-[11px] font-bold text-[#101936]">macOS</span>
                <span className="block text-[9px] font-medium text-[#6B7694]">Apple silicon · x64</span>
              </span>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={tileReveal(0.42, -4, -12)}
              whileHover={reduceMotion ? undefined : { y: -4, rotate: 0 }}
              className="pointer-events-auto relative ml-3 mt-7 flex w-fit items-center gap-2.5 rounded-2xl border border-[#E2DDF6] bg-white/95 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(24,25,68,0.08)] backdrop-blur-sm"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F5F2FF]">
                <LinuxBrandMark className="h-5 w-5" />
              </span>
              <span className="pr-1 text-left">
                <span className="block text-[11px] font-bold text-[#101936]">Linux</span>
                <span className="block text-[9px] font-medium text-[#6B7694]">AppImage · DEB · RPM</span>
              </span>
            </motion.div>
          </div>

          {/* Upper-right verified sign-in & VEYRA desktop identity tiles (Google · GitHub · VEYRA) */}
          <div
            aria-label="Verified sign-in options and desktop workspace"
            className="pointer-events-none absolute right-0 top-6 hidden w-[210px] select-none min-[1140px]:block"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 210 280"
              className="absolute inset-0 h-full w-full opacity-45"
              fill="none"
            >
              <path
                d="M92 42C48 56 32 106 46 148C61 194 116 218 76 252"
                stroke="#C6B9F7"
                strokeDasharray="4 5"
                strokeWidth="1.2"
              />
            </svg>

            <motion.div
              initial="hidden"
              animate="show"
              variants={tileReveal(0.24, 6, 14)}
              whileHover={reduceMotion ? undefined : { y: -4, rotate: 2 }}
              className="pointer-events-auto relative ml-auto mr-4 flex w-fit items-center gap-2.5 rounded-2xl border border-[#E2DDF6] bg-white/95 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(24,25,68,0.08)] backdrop-blur-sm"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F8F9FC]">
                <GoogleBrandMark className="h-5 w-5" />
              </span>
              <span className="pr-1 text-left">
                <span className="block text-[11px] font-bold text-[#101936]">Google</span>
                <span className="block text-[9px] font-medium text-[#6B7694]">Account sign-in</span>
              </span>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={tileReveal(0.34, -4, 10)}
              whileHover={reduceMotion ? undefined : { y: -4, rotate: -1 }}
              className="pointer-events-auto relative ml-auto mr-16 mt-7 flex w-fit items-center gap-2.5 rounded-2xl border border-[#E2DDF6] bg-white/95 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(24,25,68,0.08)] backdrop-blur-sm"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F1F3F8]">
                <GitHubBrandMark className="h-5 w-5 text-[#181717]" />
              </span>
              <span className="pr-1 text-left">
                <span className="block text-[11px] font-bold text-[#101936]">GitHub</span>
                <span className="block text-[9px] font-medium text-[#6B7694]">Sign-in &amp; Releases</span>
              </span>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={tileReveal(0.44, 5, 12)}
              whileHover={reduceMotion ? undefined : { y: -4, rotate: 1 }}
              className="pointer-events-auto relative ml-auto mr-2 mt-7 flex w-fit items-center gap-2.5 rounded-2xl border border-[#D9D1FA] bg-white/95 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(101,72,215,0.12)] backdrop-blur-sm"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F2EEFF]">
                <Image src="/brand/veyra-mark.svg" alt="" width={20} height={20} />
              </span>
              <span className="pr-1 text-left">
                <span className="block text-[11px] font-bold text-[#101936]">Local &amp; BYOK</span>
                <span className="block text-[9px] font-medium text-[#5F4AC3]">Private by default</span>
              </span>
            </motion.div>
          </div>

          {/* Centered Hero Copy */}
          <div className="mx-auto max-w-[780px] text-center">
            <motion.div initial="hidden" animate="show" variants={copyRise(0.02)}>
              <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#E5E0F7] bg-white/90 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-[#5F4AC3] shadow-[0_6px_20px_rgba(30,24,76,0.045)] sm:text-[11px]">
                <Image src="/brand/veyra-mark.svg" alt="" width={17} height={17} />
                The desktop interview workspace
                <span className="h-1 w-1 rounded-full bg-[#9A85F5]" />
                Built around your experience
              </span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              variants={copyRise(0.08, 18)}
              className="mt-6 text-balance text-[42px] font-bold leading-[1.02] tracking-[-0.055em] text-[#101936] sm:text-[56px] min-[900px]:text-[68px] min-[1200px]:text-[74px]"
            >
              Your Privacy-First
              <span className="mt-1 block bg-gradient-to-r from-[#8069EC] via-[#6548D7] to-[#4932AE] bg-clip-text pb-1 text-transparent">
                AI Interview Copilot
              </span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={copyRise(0.16, 14)}
              className="mx-auto mt-5 max-w-[680px] text-[15px] leading-7 text-[#596680] sm:text-[17px] sm:leading-8"
            >
              Prepare with your CV and project stories, practise realistic interview questions,
              and keep optional, clearly labelled guidance close at hand in VEYRA Desktop.
              You stay in control of what the app can access.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={copyRise(0.22, 12)}
              className="mt-7 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"
            >
              <Link href="/download" className="w-full min-[520px]:w-auto">
                <Button className="h-12 w-full rounded-full bg-[#6548D7] px-7 text-[14px] font-semibold text-white shadow-[0_12px_28px_rgba(101,72,215,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#563BC2] hover:shadow-[0_16px_34px_rgba(101,72,215,0.30)] min-[520px]:w-auto">
                  Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/live-copilot" className="w-full min-[520px]:w-auto">
                <Button
                  variant="outline"
                  className="h-12 w-full rounded-full border-[#DCDDED] bg-white/90 px-7 text-[14px] font-semibold text-[#26314F] transition-all hover:-translate-y-0.5 hover:border-[#B9ADEE] hover:bg-white min-[520px]:w-auto"
                >
                  <Play aria-hidden="true" className="h-3.5 w-3.5 fill-current text-[#6548D7]" />
                  Explore Live Copilot
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={copyRise(0.28, 10)}
              className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
            >
              {HERO_PILLS.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#68738B] sm:text-xs">
                  <Icon aria-hidden="true" className="h-4 w-4 text-[#7058D9]" />
                  {label}
                </span>
              ))}
            </motion.div>

            {/* Compact platform & sign-in row on smaller widths where flank tiles stack */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={copyRise(0.32, 8)}
              className="mx-auto mt-6 flex max-w-[670px] flex-wrap items-center justify-center gap-x-7 gap-y-3 border-t border-[#E8E5F2] pt-4 min-[1140px]:hidden"
            >
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#969DB0]">Available for desktop</span>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#59647D]">
                <WindowsBrandMark className="h-4 w-4" /> Windows
              </span>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#59647D]">
                <AppleBrandMark className="h-4 w-4" /> macOS
              </span>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#59647D]">
                <LinuxBrandMark className="h-4 w-4" /> Linux
              </span>
            </motion.div>
          </div>
        </div>

        {/* Dominant Real VEYRA Desktop Product Screenshot with 3D Scroll/Pointer Perspective & Layered Copilot Overlay */}
        <motion.div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          initial="hidden"
          animate="show"
          variants={reveal}
          className="relative mx-auto mt-10 max-w-[1140px] [perspective:1600px] sm:mt-12"
        >
          <div className="pointer-events-none absolute -inset-x-10 -inset-y-8 rounded-[48px] bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.16),transparent_68%)] blur-2xl" />

          <motion.div
            style={
              reduceMotion
                ? undefined
                : { rotateX, rotateY, scale: scrollScale, transformPerspective: 1600 }
            }
            className="relative [transform-style:preserve-3d] will-change-transform"
          >
            <motion.div
              style={reduceMotion ? undefined : { rotateX: scrollPitch }}
              className="overflow-hidden rounded-[20px] border border-[#DCDDED] bg-white p-2 shadow-[0_32px_90px_rgba(22,25,65,0.16)] sm:rounded-[26px] sm:p-3"
            >
              <div className="flex h-10 items-center justify-between px-2 sm:px-4">
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F08B83]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E9C36A]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#79C89B]" />
                </span>
                <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#8790A8] sm:text-[10px]">
                  <Image src="/brand/veyra-mark.svg" alt="" width={17} height={17} />
                  VEYRA Desktop · Actual product interface
                </span>
                <span className="hidden items-center gap-1.5 rounded-full border border-[#E4E7F0] bg-[#F7F8FC] px-2.5 py-0.5 text-[9px] font-semibold text-[#59647D] sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2FB171]" aria-hidden="true" />
                  Capture off
                </span>
              </div>

              <div className="relative overflow-hidden rounded-[13px] border border-[#E6E8F0] bg-[#F7F8FC]">
                <Image
                  src="/images/desktop/dashboard-overview.png"
                  alt="Actual VEYRA Desktop dashboard showing the user's workspace and interview preparation tools"
                  width={1440}
                  height={960}
                  priority
                  unoptimized
                  className="h-auto w-full object-top"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Floating genuine Live Copilot overlay screenshot anchored cleanly at bottom-right margin */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 16, y: 14 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease: EASE }}
            className="absolute -bottom-5 right-3 z-10 hidden w-[210px] overflow-hidden rounded-[16px] border border-[#DCD6F7] bg-white p-1.5 shadow-[0_24px_60px_rgba(22,25,65,0.22)] md:block lg:-right-6 lg:w-[250px]"
          >
            <div className="mb-1 flex items-center justify-between px-2 py-1">
              <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#5F4AC3]">
                Live Copilot overlay
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#6548D7]" aria-hidden="true" />
            </div>
            <Image
              src="/images/desktop/live-copilot-overlay.png"
              alt="Actual VEYRA Live Copilot compact floating overlay"
              width={420}
              height={480}
              unoptimized
              className="h-auto w-full rounded-[10px] border border-[#EEF0F6]"
            />
          </motion.div>
        </motion.div>

        <div className="mt-12 flex justify-center">
          <Link
            href="#interview-journey"
            className="group inline-flex items-center gap-2 rounded-full border border-[#E7E3F3] bg-white/85 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#707A92] shadow-[0_6px_18px_rgba(15,27,61,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#CFC7F2] hover:text-[#6548D7]"
          >
            See the Copilot in context
            <ArrowDown aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </Link>
        </div>

        <StaggerGrid className="mx-auto mt-12 grid max-w-[1100px] gap-4 sm:grid-cols-3 sm:gap-5 min-[900px]:mt-16">
          {HERO_CARDS.map(({ icon: Icon, title, body, href }) => (
            <StaggerCard key={title}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-[18px] border border-[#E8E8F0] bg-white p-5 shadow-[0_5px_20px_rgba(20,31,67,0.025)] transition-all duration-300 hover:-translate-y-1 hover:border-[#CFC7F2] hover:shadow-[0_18px_40px_rgba(20,31,67,0.08)] sm:p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#F2EFFF] text-[#6548D7] transition-transform duration-300 group-hover:rotate-[-4deg] group-hover:scale-105">
                  <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                </span>
                <h2 className="mt-4 text-[16px] font-semibold tracking-[-0.02em] text-[#17213D]">{title}</h2>
                <p className="mt-2 flex-1 text-[12px] leading-6 text-[#6A748C]">{body}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#6548D7]">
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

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
import { StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';
import { MOTION } from '@/lib/motion';

const EASE = MOTION.ease.out;

const HERO_PILLS = [
  { icon: Cpu, label: 'Cloud · BYOK · Local AI' },
  { icon: MicOff, label: 'Capture off by default' },
  { icon: ShieldCheck, label: 'Your context stays yours' },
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

  const reveal: Variants = {
    hidden: { opacity: 0, y: 28, scale: 0.985, filter: 'blur(5px)' },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: reduceMotion
        ? { duration: 0 }
        : { duration: 0.9, delay: 0.32, ease: EASE },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#FBFAFF] pb-16 pt-28 sm:pb-20 sm:pt-32 min-[900px]:pb-24 min-[900px]:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(107,79,224,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(107,79,224,0.055) 1px, transparent 1px)',
            backgroundSize: '76px 76px',
            maskImage: 'radial-gradient(ellipse 78% 65% at 50% 18%, #000 5%, transparent 78%)',
          }}
        />
        <div className="absolute left-1/2 top-[-25rem] h-[54rem] w-[76rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.13),transparent_68%)]" />
        <div className="absolute -left-32 top-[42rem] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(107,79,224,0.07),transparent_70%)]" />
        <div className="absolute -right-32 top-[54rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(107,79,224,0.07),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 min-[700px]:px-10 min-[1200px]:px-12">
        <div className="mx-auto max-w-[980px] text-center">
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
            className="mt-7 text-balance text-[42px] font-bold leading-[1.02] tracking-[-0.06em] text-[#101936] sm:text-[58px] min-[900px]:text-[72px] min-[1200px]:text-[78px]"
          >
            Your Privacy-First
            <span className="mt-1 block bg-gradient-to-r from-[#8069EC] via-[#6548D7] to-[#4932AE] bg-clip-text pb-1 text-transparent">
              AI Interview Copilot.
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={copyRise(0.16, 14)}
            className="mx-auto mt-6 max-w-[730px] text-[15px] leading-7 text-[#596680] sm:text-[17px] sm:leading-8"
          >
            Prepare with your CV and project stories, practise realistic interview questions,
            and keep optional, clearly labelled guidance close at hand in VEYRA Desktop.
            You stay in control of what the app can access.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={copyRise(0.23, 12)}
            className="mt-8 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"
          >
            <Link href="/download" className="w-full min-[520px]:w-auto">
              <Button className="h-12 w-full rounded-full bg-[#6548D7] px-7 text-[14px] font-semibold text-white shadow-[0_12px_28px_rgba(101,72,215,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#563BC2] hover:shadow-[0_16px_34px_rgba(101,72,215,0.30)] min-[520px]:w-auto">
                Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/live-copilot" className="w-full min-[520px]:w-auto">
              <Button variant="outline" className="h-12 w-full rounded-full border-[#DCDDED] bg-white/90 px-7 text-[14px] font-semibold text-[#26314F] transition-all hover:-translate-y-0.5 hover:border-[#B9ADEE] hover:bg-white min-[520px]:w-auto">
                <Play aria-hidden="true" className="h-3.5 w-3.5 fill-current text-[#6548D7]" />
                Explore Live Copilot
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={copyRise(0.3, 10)}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {HERO_PILLS.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#68738B] sm:text-xs">
                <Icon aria-hidden="true" className="h-4 w-4 text-[#7058D9]" />
                {label}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={copyRise(0.36, 8)}
            className="mx-auto mt-8 flex max-w-[670px] flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[#E8E5F2] pt-5"
          >
            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#969DB0]">Available for desktop</span>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#59647D]">
              <Image src="/brand/platforms/windows.svg" alt="" width={16} height={16} /> Windows
            </span>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#59647D]">
              <Image src="/brand/platforms/apple.svg" alt="" width={15} height={17} /> macOS
            </span>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#59647D]">
              <Image src="/brand/platforms/linux.svg" alt="" width={16} height={16} /> Linux
            </span>
          </motion.div>
        </div>

        <motion.div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          initial="hidden"
          animate="show"
          variants={reveal}
          className="relative mx-auto mt-12 max-w-[1160px] [perspective:1600px] sm:mt-16"
        >
          <div className="pointer-events-none absolute -inset-x-12 -inset-y-10 rounded-[48px] bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.17),transparent_68%)] blur-2xl" />
          <motion.div
            style={{ rotateX, rotateY, transformPerspective: 1600 }}
            className="relative [transform-style:preserve-3d] will-change-transform"
          >
            <div className="overflow-hidden rounded-[20px] border border-[#DCDDED] bg-white p-2 shadow-[0_38px_100px_rgba(22,25,65,0.17)] sm:rounded-[26px] sm:p-3">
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
                <span className="w-8" />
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
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -18, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.65, delay: 0.72, ease: EASE }}
            className="absolute -left-2 top-[18%] z-10 hidden rounded-2xl border border-[#E5E1F6] bg-white/95 p-3.5 shadow-[0_18px_48px_rgba(25,25,65,0.13)] backdrop-blur sm:block lg:-left-7"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1EEFF] text-[#6548D7]"><FileText className="h-4 w-4" /></span>
              <span>
                <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#929AAF]">Your context</span>
                <span className="mt-0.5 block text-[11px] font-semibold text-[#202B49]">CV · Projects · Role notes</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 18, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.65, delay: 0.88, ease: EASE }}
            className="absolute -right-2 bottom-[14%] z-10 hidden rounded-2xl border border-[#E5E1F6] bg-white/95 p-3.5 shadow-[0_18px_48px_rgba(25,25,65,0.13)] backdrop-blur lg:block"
          >
            <div className="flex items-center gap-2 text-[10px] font-semibold text-[#6548D7]"><ShieldCheck className="h-3.5 w-3.5" /> Capture is your choice</div>
            <p className="mt-1.5 max-w-[165px] text-[10px] leading-4 text-[#68738B]">Microphone and screen access stay off until you start them.</p>
          </motion.div>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <Link
            href="#interview-journey"
            className="group inline-flex items-center gap-2 rounded-full border border-[#E7E3F3] bg-white/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#707A92] shadow-[0_6px_18px_rgba(15,27,61,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#CFC7F2] hover:text-[#6548D7]"
          >
            See the Copilot in context
            <ArrowDown aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </Link>
        </div>

        <StaggerGrid className="mx-auto mt-14 grid max-w-[1100px] gap-4 sm:grid-cols-3 sm:gap-5 min-[900px]:mt-20">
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

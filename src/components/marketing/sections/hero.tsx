'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  AudioLines,
  BookOpenCheck,
  FileText,
  Laptop,
  MicOff,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroLiveStage } from '@/components/marketing/sections/hero-live-stage';
import { Eyebrow } from '@/components/marketing/section-heading';
import { StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';

const HERO_CARDS = [
  {
    icon: BookOpenCheck,
    title: 'Practice with purpose',
    body: 'Rehearse behavioural, technical, coding and case-study questions with structured feedback.',
    href: '/features#practice-studio',
  },
  {
    icon: FileText,
    title: 'Bring your own context',
    body: 'Keep your CV, project notes and real examples close to the work you are preparing for.',
    href: '/features#privacy-controls',
  },
  {
    icon: AudioLines,
    title: 'Guidance when you need it',
    body: 'Use the compact desktop Copilot in supported sessions, with clear controls over capture.',
    href: '/live-copilot',
  },
];

const TRUST_POINTS = [
  { icon: Laptop, label: 'Windows · macOS · Linux' },
  { icon: ShieldCheck, label: 'Privacy-led by design' },
  { icon: MicOff, label: 'Capture off by default' },
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#FAF9FF] pb-16 pt-28 sm:pb-20 sm:pt-32 min-[900px]:pb-24 min-[900px]:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-26rem] h-[52rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.13),transparent_66%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DCD6F5] to-transparent" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(107,79,224,0.07),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 min-[700px]:px-10 min-[1200px]:px-12">
        <div className="mx-auto max-w-[900px] text-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Eyebrow>THE DESKTOP INTERVIEW WORKSPACE</Eyebrow>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.04 }}
            className="mt-5 text-balance text-[40px] font-bold leading-[1.04] tracking-[-0.055em] text-[#101936] sm:text-[54px] min-[900px]:text-[66px] min-[1200px]:text-[72px]"
          >
            Bring your experience.
            <span className="block bg-gradient-to-r from-[#765DE7] via-[#6548D7] to-[#4E39B8] bg-clip-text text-transparent">
              Make every answer stronger.
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mx-auto mt-6 max-w-[690px] text-[15px] leading-7 text-[#5F6A84] sm:text-[17px] sm:leading-8"
          >
            Prepare with your own CV and project stories, practise with realistic questions,
            and keep optional, clearly labelled guidance close at hand in VEYRA Desktop.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"
          >
            <Link href="/download" className="w-full min-[520px]:w-auto">
              <Button className="h-12 w-full rounded-full bg-[#6548D7] px-7 text-[14px] font-semibold text-white shadow-[0_12px_28px_rgba(101,72,215,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#563BC2] hover:shadow-[0_16px_34px_rgba(101,72,215,0.30)] min-[520px]:w-auto">
                Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/how-it-works" className="w-full min-[520px]:w-auto">
              <Button variant="outline" className="h-12 w-full rounded-full border-[#DCDDED] bg-white/90 px-7 text-[14px] font-semibold text-[#26314F] transition-all hover:-translate-y-0.5 hover:border-[#B9ADEE] hover:bg-white min-[520px]:w-auto">
                <Play aria-hidden="true" className="h-3.5 w-3.5 fill-current text-[#6548D7]" />
                See how it works
              </Button>
            </Link>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {TRUST_POINTS.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2 text-[11px] font-medium text-[#68738B] sm:text-xs">
                <Icon aria-hidden="true" className="h-4 w-4 text-[#7058D9]" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <HeroLiveStage />

        <StaggerGrid className="mx-auto mt-20 grid max-w-[1100px] gap-4 sm:grid-cols-3 sm:gap-5 min-[900px]:mt-24">
          {HERO_CARDS.map(({ icon: Icon, title, body, href }) => (
            <StaggerCard key={title}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-[17px] border border-[#E8E8F0] bg-white p-5 shadow-[0_5px_20px_rgba(20,31,67,0.025)] transition-all duration-200 hover:-translate-y-1 hover:border-[#CFC7F2] hover:shadow-[0_18px_40px_rgba(20,31,67,0.08)] sm:p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#F2EFFF] text-[#6548D7] transition-transform duration-200 group-hover:scale-105">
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

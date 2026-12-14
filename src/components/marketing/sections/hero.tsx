'use client';

import Link from 'next/link';
import Image from 'next/image';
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
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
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

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-[1160px] sm:mt-16"
        >
          <div className="absolute -inset-x-8 bottom-8 top-12 rounded-[36px] bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.12),transparent_70%)] blur-2xl" />

          <div className="relative rounded-[22px] border border-[#E1E2EF] bg-white p-2.5 shadow-[0_34px_90px_rgba(26,31,67,0.15)] sm:rounded-[26px] sm:p-3.5">
            <div className="flex h-9 items-center justify-between px-2 sm:px-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#F08B83]" />
                <span className="h-2 w-2 rounded-full bg-[#E9C36A]" />
                <span className="h-2 w-2 rounded-full bg-[#79C89B]" />
              </div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#98A0B4] sm:text-[10px]">
                VEYRA DESKTOP · YOUR WORKSPACE
              </span>
              <span className="w-8" />
            </div>

            <div className="relative overflow-hidden rounded-[15px] border border-[#E7E8F0] bg-[#F3F5FA]">
              <Image
                src="/images/desktop/dashboard-overview.png"
                alt="VEYRA Desktop dashboard showing the interview preparation workspace"
                width={1600}
                height={1067}
                priority
                unoptimized
                className="h-auto w-full object-cover object-top"
              />
            </div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -18, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="absolute -bottom-8 left-2 z-20 hidden w-[230px] overflow-hidden rounded-[17px] border-[5px] border-white bg-white shadow-[0_20px_50px_rgba(18,25,55,0.22)] sm:block min-[900px]:-left-10 min-[900px]:w-[260px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#E8E5F5]">
              <Image
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=85"
                alt="Professional preparing at a laptop in a bright, modern workspace"
                fill
                unoptimized
                sizes="260px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101936]/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70">Your next conversation</p>
                <p className="mt-1 text-[14px] font-semibold leading-5 text-white">Prepared, not scripted.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 18, y: 12, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="absolute -bottom-7 right-3 z-20 w-[42%] max-w-[320px] overflow-hidden rounded-[14px] border-[4px] border-white bg-white shadow-[0_20px_48px_rgba(18,25,55,0.24)] sm:-right-2 min-[900px]:-right-7"
          >
            <Image
              src="/images/desktop/live-copilot-overlay.png"
              alt="VEYRA Live Copilot compact desktop overlay with visible capture controls"
              width={640}
              height={480}
              unoptimized
              className="h-auto w-full"
            />
          </motion.div>

          <div className="absolute -right-1 top-7 z-20 hidden items-center gap-2 rounded-full border border-[#E6E2F5] bg-white/95 px-3 py-2 text-[10px] font-semibold text-[#35405D] shadow-[0_10px_28px_rgba(18,25,55,0.10)] backdrop-blur sm:inline-flex min-[900px]:-right-4">
            <span className="h-2 w-2 rounded-full bg-[#2AA879]" />
            Your context stays in view
          </div>
        </motion.div>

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

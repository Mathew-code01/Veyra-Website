'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Download,
  FileText,
  MicOff,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const EASE = [0.22, 1, 0.36, 1] as const;

const JOURNEY = [
  { icon: Download, label: 'Install', meta: 'Desktop app' },
  { icon: UserRound, label: 'Sign in', meta: 'Your account' },
  { icon: Target, label: 'Set the mode', meta: 'Match the round' },
  { icon: FileText, label: 'Add context', meta: 'Your evidence' },
  { icon: MicOff, label: 'Choose capture', meta: 'Off by default' },
  { icon: Sparkles, label: 'Live session', meta: 'You stay in control' },
] as const;

const CHAPTERS = [
  { href: '#getting-started', label: 'Getting started' },
  { href: '#understanding', label: 'Understanding' },
  { href: '#pipeline', label: 'The pipeline' },
  { href: '#copilot', label: 'The copilot' },
  { href: '#scenarios', label: 'Scenarios' },
  { href: '#control', label: 'Control' },
];

export function HowItWorksHero() {
  const reduceMotion = Boolean(useReducedMotion());
  const railRef = useRef<HTMLOListElement>(null);

  const rise = (delay: number, y = 12): Variants => ({
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.6, delay, ease: EASE },
    },
  });

  return (
    <section className="relative overflow-hidden bg-[#F7F8FC] pb-12 pt-24 sm:pt-28 min-[900px]:pb-16 min-[900px]:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(15,27,61,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,27,61,0.045) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 0%, #000 10%, transparent 78%)',
            maskImage: 'radial-gradient(ellipse 85% 75% at 50% 0%, #000 10%, transparent 78%)',
          }}
        />
        <div className="absolute left-1/2 top-[-300px] h-[560px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.12),transparent_68%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid items-center gap-12 min-[1024px]:grid-cols-12 min-[1024px]:gap-10">
          <div className="min-[1024px]:col-span-5">
            <motion.div initial="hidden" animate="show" variants={rise(0.02)}>
              <ChapterLabel>How it works / A guided walkthrough</ChapterLabel>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              variants={rise(0.1)}
              className="mt-5 text-balance text-[38px] font-bold leading-[1.05] tracking-[-0.035em] text-[#0F1B3D] min-[700px]:text-[50px] min-[1024px]:text-[52px] min-[1280px]:text-[58px]"
            >
              The interview is the moment.
              <span className="block text-[#6B4FE0]">Everything else is preparation.</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={rise(0.18)}
              className="mt-5 max-w-[540px] text-[16px] leading-[1.7] text-[#3B4766] min-[700px]:text-[17px]"
            >
              Follow one candidate from install to the live conversation. Each step shows what VEYRA
              does, what it needs from you, and what stays under your control — so nothing about the
              session is a surprise.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={rise(0.26)}
              className="mt-8 flex flex-col gap-3 min-[520px]:flex-row"
            >
              <Link href="/download" className="w-full min-[520px]:w-auto">
                <Button
                  size="lg"
                  className="h-12 w-full rounded-[12px] bg-[#6B4FE0] px-6 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(107,79,224,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#5638C4] hover:shadow-[0_16px_34px_rgba(107,79,224,0.34)] active:translate-y-0 min-[520px]:w-auto"
                >
                  Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/features" className="w-full min-[520px]:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 w-full rounded-[12px] border-[#D8DDEA] bg-white px-6 text-[15px] font-semibold text-[#0F1B3D] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#6B4FE0] hover:text-[#6B4FE0] min-[520px]:w-auto"
                >
                  <Play aria-hidden="true" className="h-4 w-4 fill-current text-[#6B4FE0]" />
                  Explore features
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={rise(0.34)}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5"
            >
              {[
                { icon: ShieldCheck, label: 'You approve every step' },
                { icon: MicOff, label: 'Capture off by default' },
                { icon: Check, label: 'Nothing sent for you' },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 text-[12px] font-medium text-[#59627B]">
                  <Icon aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                  {label}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={rise(0.22, 24)}
            className="relative min-[1024px]:col-span-7"
          >
            <div className="relative mx-auto w-full max-w-[720px]">
              <div className="absolute -inset-3 rounded-[26px] bg-[radial-gradient(ellipse_at_30%_20%,rgba(107,79,224,0.16),transparent_65%)] blur-2xl" aria-hidden="true" />

              <div className="relative overflow-hidden rounded-[22px] border border-[#DDE1EC] bg-white shadow-[0_34px_90px_rgba(15,27,61,0.16)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E7F0] bg-[#FBFAFF] px-4 py-3 min-[700px]:px-5">
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#DDE1EC]" />
                      <span className="h-2 w-2 rounded-full bg-[#DDE1EC]" />
                      <span className="h-2 w-2 rounded-full bg-[#DDE1EC]" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                      Candidate journey · illustrative
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6B4FE0]/20 bg-[#F5F2FF] px-2.5 py-1 text-[9px] font-semibold text-[#5638C4]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#6B4FE0]" aria-hidden="true" />
                    6 steps · one session
                  </span>
                </div>

                <div className="p-4 min-[700px]:p-6">
                  <ol ref={railRef} className="relative space-y-0">
                    <span
                      aria-hidden="true"
                      className="absolute bottom-6 left-[15px] top-6 w-px bg-gradient-to-b from-[#6B4FE0]/50 via-[#6B4FE0]/25 to-[#E4E7F0]"
                    />
                    {JOURNEY.map(({ icon: Icon, label, meta }, index) => {
                      const last = index === JOURNEY.length - 1;
                      const active = index === 5;
                      return (
                        <motion.li
                          key={label}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { duration: 0.45, delay: 0.35 + index * 0.09, ease: EASE }
                          }
                          className="relative flex items-center gap-3.5 py-2.5"
                        >
                          <span
                            className={[
                              'relative z-10 grid h-[31px] w-[31px] shrink-0 place-items-center rounded-full border-2 bg-white',
                              active
                                ? 'border-[#6B4FE0] text-[#6B4FE0] shadow-[0_0_0_4px_rgba(107,79,224,0.12)]'
                                : index < 5
                                  ? 'border-[#1F8A5B]/40 text-[#1F8A5B]'
                                  : 'border-[#E4E7F0] text-[#9AA1B8]',
                            ].join(' ')}
                          >
                            {index < 5 ? (
                              <Check aria-hidden="true" className="h-3.5 w-3.5" />
                            ) : (
                              <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p
                                className={[
                                  'text-[13px] font-semibold',
                                  active ? 'text-[#0F1B3D]' : 'text-[#3B4766]',
                                ].join(' ')}
                              >
                                {label}
                              </p>
                              {active && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F2FF] px-2 py-0.5 text-[8px] font-semibold text-[#5638C4]">
                                  <span className="h-1 w-1 animate-pulse rounded-full bg-[#6B4FE0]" aria-hidden="true" />
                                  Live moment
                                </span>
                              )}
                              {last && !active && (
                                <span className="rounded-full border border-[#E4E7F0] bg-[#F7F8FC] px-2 py-0.5 text-[8px] font-semibold text-[#9AA1B8]">
                                  Next
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[10px] text-[#6B7694]">{meta}</p>
                          </div>
                          <span className="text-[10px] font-semibold tabular-nums text-[#CBD5E1]">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </motion.li>
                      );
                    })}
                  </ol>

                  <div className="mt-4 flex items-start gap-2.5 rounded-[10px] border border-[#E4E7F0] bg-[#F7F8FC] px-3.5 py-3">
                    <ShieldCheck aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B4FE0]" />
                    <p className="text-[10px] leading-4 text-[#6B7694]">
                      Steps 1–5 happen before the interview. The live session begins only when you start
                      it, and capture remains visible throughout.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 border-t border-[#E4E7F0] pt-5 min-[900px]:mt-16">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="mr-1 shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9AA1B8]">
              The walkthrough
            </span>
            {CHAPTERS.map((chapter, index) => (
              <span key={chapter.href} className="flex shrink-0 items-center gap-2">
                {index > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#CBD5E1]" />}
                <Link
                  href={chapter.href}
                  className="rounded-full px-2.5 py-1.5 text-[11px] font-medium text-[#6B7694] transition-colors hover:bg-white hover:text-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]"
                >
                  {chapter.label}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

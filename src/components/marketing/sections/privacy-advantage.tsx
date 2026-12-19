'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Eye,
  FileCheck2,
  KeyRound,
  Mic,
  MicOff,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AppleBrandMark,
  LinuxBrandMark,
  WindowsBrandMark,
} from '@/components/marketing/brand-marks';
import { ScrollReveal, StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';
import { SectionHeading } from '@/components/marketing/section-heading';

const PRIVACY_PILLARS = [
  {
    num: '01',
    icon: MicOff,
    title: 'Capture Off By Default',
    summary: 'Microphone and screen capture never start automatically. Nothing is recorded unless you explicitly start a session.',
    detail: 'All seven OS permission categories (microphone, screen capture, notifications, accessibility, documents) are requested transparently during onboarding and can be skipped or revoked anytime.',
  },
  {
    num: '02',
    icon: Eye,
    title: 'Visible Session State',
    summary: 'Always know when capture is active, paused, or off — with one-click Pause, Stop, and Hide controls.',
    detail: 'The Live Copilot overlay displays live status chips (Mic off / Mic on, Screen off / active, Paused) so you never have to guess what is running.',
  },
  {
    num: '03',
    icon: KeyRound,
    title: 'OS-Secured Credentials',
    summary: 'BYOK API keys are stored in Electron safeStorage on your computer — never in browser storage or plain logs.',
    detail: 'IPC communication uses context isolation with Node integration disabled, and the local Desktop API binds strictly to loopback (localhost).',
  },
  {
    num: '04',
    icon: Cpu,
    title: 'Local-Only AI Mode',
    summary: 'Run supported models and Whisper transcription directly on compatible hardware with zero external AI calls.',
    detail: 'VEYRA assesses your hardware before recommending local models so you know what runs reliably on your machine.',
  },
  {
    num: '05',
    icon: FileCheck2,
    title: 'Evidence vs Suggestions',
    summary: 'Your confirmed CV facts stay strictly separated from AI-generated suggestions.',
    detail: 'Every suggestion is clearly labelled as AI-generated, and you control which documents and STAR stories are included in session context.',
  },
];

const PLATFORM_TILES = [
  { icon: WindowsBrandMark, name: 'Windows 10 / 11', status: 'NSIS & Portable' },
  { icon: AppleBrandMark, name: 'macOS', status: 'Intel & Apple Silicon' },
  { icon: LinuxBrandMark, name: 'Linux', status: 'AppImage, DEB & RPM' },
  { icon: Mic, name: 'Whisper STT', status: 'Local Transcription' },
  { icon: FileCheck2, name: 'CV & PDF Context', status: 'Local Library' },
  { icon: ShieldCheck, name: 'Desktop Overlay', status: 'User Controlled' },
];

export function PrivacyAdvantageSection() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <>
      {/* Section 3: Dark Privacy Advantage */}
      <section id="privacy" className="bg-[#0B1330] py-16 text-white min-[900px]:py-24">
        <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
          <ScrollReveal>
            <SectionHeading
              eyebrow="05 / Privacy by design"
              light
              align="center"
              className="mx-auto max-w-[700px]"
              title={
                <>
                  Your <span className="text-[#B9A9FF]">Privacy-First</span> Advantage
                </>
              }
              description="Built for low-distraction desktop assistance where you control capture, credentials, and where your data is processed."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.06} className="mt-10">
            <div className="grid overflow-hidden rounded-[20px] border border-white/10 bg-[#111A3D] lg:grid-cols-[0.78fr_1.22fr]">
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#CFC5FF]">
                  <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
                  In VEYRA Desktop
                </span>
                <h3 className="mt-5 max-w-[420px] text-[26px] font-semibold leading-[1.12] tracking-[-0.035em] text-white sm:text-[32px]">
                  Privacy is visible, not just promised.
                </h3>
                <p className="mt-4 max-w-[440px] text-[13px] leading-6 text-slate-300 sm:text-sm">
                  Review permissions, capture state and device access in the desktop workspace.
                  The controls are part of the product experience, not hidden in fine print.
                </p>
                <Link href="/privacy" className="mt-6 inline-flex w-fit items-center gap-2 text-[13px] font-semibold text-[#CFC5FF] transition-colors hover:text-white">
                  Explore privacy controls <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
              <div className="flex items-center bg-[#080E23] p-3 sm:p-5">
                <div className="overflow-hidden rounded-[13px] border border-white/10 bg-[#0A1026] shadow-[0_22px_60px_rgba(0,0,0,0.28)]">
                  <Image
                    src="/images/desktop/settings-privacy.png"
                    alt="VEYRA Desktop privacy settings showing permission and capture controls"
                    width={1440}
                    height={960}
                    unoptimized
                    className="h-auto w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          <StaggerGrid className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PRIVACY_PILLARS.map((item) => {
              const Icon = item.icon;
              const isOpen = expanded === item.num;
              return (
                <StaggerCard key={item.num}>
                  <article className="flex h-full flex-col justify-between rounded-[16px] border border-white/10 bg-[#111A3D] p-5 transition-colors hover:border-[#9A85F5]/50">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-semibold text-slate-500">{item.num}</span>
                        <button
                          type="button"
                          onClick={() => setExpanded(isOpen ? null : item.num)}
                          aria-expanded={isOpen}
                          aria-label={`${isOpen ? 'Hide' : 'Show'} details for ${item.title}`}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                        >
                          <Plus
                            aria-hidden="true"
                            className={`h-3.5 w-3.5 transition-transform duration-150 ${isOpen ? 'rotate-45' : ''}`}
                          />
                        </button>
                      </div>

                      <div className="my-5 flex h-24 items-center justify-center rounded-[12px] border border-white/10 bg-[radial-gradient(circle_at_center,rgba(107,79,224,0.22),rgba(11,19,48,0.8))]">
                        <Icon aria-hidden="true" className="h-8 w-8 text-[#D6CBFF]" />
                      </div>

                      <h3 className="text-[16px] font-semibold text-white">{item.title}</h3>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.p
                          key={isOpen ? 'detail' : 'summary'}
                          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="mt-2 text-xs leading-5 text-slate-300"
                        >
                          {isOpen ? item.detail : item.summary}
                        </motion.p>
                      </AnimatePresence>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : item.num)}
                      className="mt-5 inline-flex items-center gap-1.5 self-start rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
                    >
                      {isOpen ? 'Show summary' : 'See details'}
                    </button>
                  </article>
                </StaggerCard>
              );
            })}
          </StaggerGrid>

          <ScrollReveal className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/privacy">
              <Button size="lg" className="h-11 rounded-[10px] bg-white px-5 text-sm font-semibold text-[#0B1330] hover:bg-[#F5F2FF]">
                Read Privacy Architecture
              </Button>
            </Link>
            <Link href="/how-it-works">
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-[10px] border-white/25 bg-transparent px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                How It Works <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4: Platform & Core Capabilities Strip */}
      <section className="border-b border-[#E4E7F0] bg-white py-14 min-[900px]:py-16">
        <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
          <div className="flex items-center justify-center gap-2 text-center">
            <ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" />
            <p className="text-sm font-medium text-[#0F1B3D]">
              One shared Desktop codebase across major operating systems &amp; local pipelines
            </p>
          </div>

          <StaggerGrid className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PLATFORM_TILES.map(({ icon: Icon, name, status }) => (
              <StaggerCard key={name}>
                <div className="flex h-full flex-col items-center rounded-[14px] border border-[#E4E7F0] bg-[#F7F8FC] p-4 text-center transition-colors hover:border-[#6B4FE0]/40">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E4E7F0] bg-white text-[#6B4FE0] shadow-xs">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#0F1B3D]">{name}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#1F8A5B]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1F8A5B]" aria-hidden="true" />
                    {status}
                  </p>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>

          <p className="mt-5 text-center text-xs text-[#6B7694]">
            Always follow your employer, school, and meeting platform policies. VEYRA never claims to bypass proctoring or security controls.
          </p>
        </div>
      </section>
    </>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Cloud,
  Cpu,
  HardDrive,
  KeyRound,
  Laptop,
  LockKeyhole,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  ChapterLabel,
  ProductFrame,
  StatusChip,
} from '@/components/marketing/product/chrome';
import { ClipLine, ScrollReveal, StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';
import { MOTION } from '@/lib/motion';

type RouteId = 'cloud' | 'byok' | 'local' | 'offline';

const EXECUTION_ROUTES: {
  id: RouteId;
  label: string;
  tag: string;
  icon: typeof Cloud;
  summary: string;
  hops: string[];
  guarantees: string[];
  caveats: string;
  tone: 'indigo' | 'blue' | 'green' | 'amber';
}[] = [
  {
    id: 'cloud',
    label: 'VEYRA Cloud',
    tag: 'Managed credits / plans',
    icon: Cloud,
    summary:
      'Optional VEYRA-hosted inference for accounts with cloud credits or an active plan. Nothing needs to be downloaded onto your drive to run.',
    hops: ['VEYRA Desktop', 'VEYRA API', 'Hosted Model'],
    guarantees: [
      'Zero local GPU or VRAM setup required.',
      'Requires sign-in and active credit balance or eligible allowance.',
      'Prompts leave your machine over HTTPS to VEYRA’s configured provider.',
    ],
    caveats:
      'VEYRA never claims free unlimited cloud inference. You can explore Desktop locally or use BYOK without upgrading to a paid subscription.',
    tone: 'indigo',
  },
  {
    id: 'byok',
    label: 'Bring Your Own Key',
    tag: 'OS Keychain protected',
    icon: KeyRound,
    summary:
      'Connect your own API key directly inside Desktop Settings. Requests authenticate straight from your machine to the provider you choose.',
    hops: ['VEYRA Desktop', 'OS Secure Storage', 'Your Provider API'],
    guarantees: [
      'API keys are encrypted with Electron safeStorage (OS keychain where supported).',
      'Keys are never transmitted to the VEYRA marketing website or logged in diagnostics.',
      'Provider billing and rate limits stay under your own account.',
    ],
    caveats:
      'Provider model availability depends on what your chosen endpoint currently exposes.',
    tone: 'blue',
  },
  {
    id: 'local',
    label: 'Local On-Device AI',
    tag: 'Private & offline-ready',
    icon: Cpu,
    summary:
      'Run compatible open-weight models directly on your CPU/GPU. Prompts and interview transcripts stay on your disk.',
    hops: ['VEYRA Desktop', 'Hardware Preflight', 'Local Runtime'],
    guarantees: [
      'Hardware preflight reports available RAM, cores, and GPU context before downloading.',
      'Large model weights are never downloaded silently without explicit user confirmation.',
      'Models can be verified, paused, or removed cleanly from Storage settings.',
    ],
    caveats:
      'Latency and context window depend on your hardware RAM/VRAM and selected model quantization.',
    tone: 'green',
  },
  {
    id: 'offline',
    label: 'Prep Without AI',
    tag: 'Zero cost / zero cloud',
    icon: HardDrive,
    summary:
      'Install and launch VEYRA without entering a credit card or API key. Organize CVs, STAR stories, and interview notes completely locally.',
    hops: ['VEYRA Desktop', 'Local SQLite DB', 'Your Preparation'],
    guarantees: [
      'No paid account needed merely to install, open, or organize your interview material.',
      'All structured notes and practice prompts persist in your local user directory.',
      'Upgrade or switch routing later inside Settings without reinstalling.',
    ],
    caveats:
      'Live AI phrasing and evaluation require configuring at least one inference path above.',
    tone: 'amber',
  },
];

const TONE_MAP = {
  indigo: {
    badge: 'border-[#6B4FE0]/30 bg-[#F5F2FF] text-[#5638C4]',
    node: 'border-[#6B4FE0]/40 bg-[#F5F2FF] text-[#5638C4]',
    dot: 'bg-[#6B4FE0]',
  },
  blue: {
    badge: 'border-[#2B6CB0]/30 bg-[#EAF3FB] text-[#1F5A93]',
    node: 'border-[#2B6CB0]/40 bg-[#EAF3FB] text-[#1F5A93]',
    dot: 'bg-[#2B6CB0]',
  },
  green: {
    badge: 'border-[#1F8A5B]/30 bg-[#E6F5EE] text-[#1F8A5B]',
    node: 'border-[#1F8A5B]/40 bg-[#E6F5EE] text-[#1F8A5B]',
    dot: 'bg-[#1F8A5B]',
  },
  amber: {
    badge: 'border-[#B45309]/30 bg-[#FDF3E3] text-[#9A5B00]',
    node: 'border-[#B45309]/40 bg-[#FDF3E3] text-[#9A5B00]',
    dot: 'bg-[#B45309]',
  },
} as const;

const SECURITY_PRINCIPLES = [
  {
    title: 'Explicit download consent',
    detail:
      'Desktop displays exact model footprint and hardware requirements before fetching weights.',
  },
  {
    title: 'Preserved user data on update',
    detail:
      'NSIS, macOS, and Linux updates keep local SQLite databases and encrypted keychains intact.',
  },
  {
    title: 'Honest capability flags',
    detail:
      'VEYRA inspects what runtime and provider keys are actually present rather than pretending offline hardware can run hosted-tier models silently.',
  },
  {
    title: 'Reversible anytime',
    detail:
      'Switch between Local, BYOK, or VEYRA Cloud inside Settings in seconds—no reinstall needed.',
  },
];

export function AiConfigurationExperience() {
  const reduceMotion = Boolean(useReducedMotion());
  const [selectedId, setSelectedId] = useState<RouteId>('byok');
  const active = EXECUTION_ROUTES.find((r) => r.id === selectedId) ?? EXECUTION_ROUTES[1]!;
  const tone = TONE_MAP[active.tone];

  return (
    <>
      {/* Editorial Hero with Architectural Grid */}
      <section className="relative overflow-hidden bg-[#FBFAFF] pb-14 pt-24 sm:pt-28 min-[900px]:pb-20 min-[900px]:pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(107,79,224,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(107,79,224,0.06) 1px, transparent 1px)',
              backgroundSize: '76px 76px',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 70% at 55% 20%, #000 8%, transparent 76%)',
              maskImage:
                'radial-gradient(ellipse 80% 70% at 55% 20%, #000 8%, transparent 76%)',
            }}
          />
          <div className="absolute left-1/2 top-[-240px] h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.11),transparent_68%)]" />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
          <div className="grid items-center gap-12 min-[1024px]:grid-cols-12 min-[1024px]:gap-10">
            <div className="min-[1024px]:col-span-5">
              <ChapterLabel>AI Configuration / Execution routing</ChapterLabel>
              <h1 className="mt-4 text-[38px] font-bold leading-[1.04] tracking-[-0.035em] text-[#0F1B3D] min-[700px]:text-[52px]">
                <ClipLine delay={0.04}>Run it on your hardware,</ClipLine>
                <ClipLine delay={0.11}>your API keys,</ClipLine>
                <ClipLine delay={0.18}>
                  <span className="text-[#6B4FE0]">or hosted cloud.</span>
                </ClipLine>
              </h1>

              <p className="mt-5 max-w-[490px] text-[16px] leading-[1.7] text-[#3B4766]">
                Downloading and launching VEYRA Desktop never requires a paid subscription. Choose
                the inference route that matches your privacy boundary, hardware capacity, and
                budget.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full bg-[#6B4FE0] text-white hover:bg-[#5638C4]">
                  <Link href="/download">
                    Download VEYRA <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full border-[#D8DDEA] bg-white text-[#0F1B3D] hover:border-[#6B4FE0] hover:text-[#5638C4]"
                >
                  <Link href="/features#ai">See in features</Link>
                </Button>
              </div>
            </div>

            <div className="min-[1024px]:col-span-7">
              <ProductFrame
                label="Interactive data path · VEYRA Desktop routing"
                right={<StatusChip tone="confirmed">Verified architecture</StatusChip>}
              >
                <div className="p-5 min-[700px]:p-6">
                  {/* Route Selector Pills */}
                  <div
                    role="group"
                    aria-label="Select AI execution route"
                    className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                  >
                    {EXECUTION_ROUTES.map((route) => {
                      const selected = route.id === selectedId;
                      const Icon = route.icon;
                      return (
                        <button
                          key={route.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setSelectedId(route.id)}
                          className={[
                            'relative flex flex-col items-start rounded-[12px] border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]',
                            selected
                              ? 'border-[#6B4FE0]/40 bg-[#F5F2FF] shadow-sm'
                              : 'border-[#E4E7F0] bg-[#FBFAFF] hover:border-[#C6BDFB] hover:bg-white',
                          ].join(' ')}
                        >
                          <span
                            className={[
                              'grid h-7 w-7 place-items-center rounded-lg border',
                              selected
                                ? 'border-[#6B4FE0]/30 bg-[#6B4FE0] text-white'
                                : 'border-[#E4E7F0] bg-white text-[#6B7694]',
                            ].join(' ')}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-2 block text-[12px] font-semibold text-[#0F1B3D]">
                            {route.label}
                          </span>
                          <span className="mt-0.5 block text-[10px] text-[#6B7694]">{route.tag}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Path Visualizer */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: MOTION.duration.base, ease: MOTION.ease.out }
                      }
                      className="mt-5 space-y-4"
                    >
                      <div className="rounded-[14px] border border-[#E4E7F0] bg-[#F7F8FC] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${tone.badge}`}
                          >
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            {active.tag}
                          </span>
                          <span className="text-[11px] font-medium text-[#6B7694]">
                            3-hop execution boundary
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-3 gap-2">
                          {active.hops.map((hop, index) => (
                            <div
                              key={hop}
                              className={[
                                'relative flex flex-col items-center rounded-[11px] border px-2 py-3 text-center',
                                index === 2 ? tone.node : 'border-[#E4E7F0] bg-white text-[#0F1B3D]',
                              ].join(' ')}
                            >
                              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#F7F8FC]">
                                {index === 0 ? (
                                  <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : index === 1 ? (
                                  <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Server className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                              </span>
                              <span className="mt-2 text-[11px] font-semibold">{hop}</span>
                              {index < 2 && (
                                <span
                                  aria-hidden="true"
                                  className={`absolute -right-2 top-1/2 hidden h-1.5 w-1.5 -translate-y-1/2 rounded-full sm:block ${tone.dot}`}
                                />
                              )}
                            </div>
                          ))}
                        </div>

                        <p className="mt-4 text-[13px] leading-6 text-[#3B4766]">{active.summary}</p>
                      </div>

                      <div className="grid gap-2.5 sm:grid-cols-3">
                        {active.guarantees.map((item) => (
                          <div
                            key={item}
                            className="rounded-[10px] border border-[#E4E7F0] bg-white px-3 py-2.5"
                          >
                            <Check className="h-3.5 w-3.5 text-[#1F8A5B]" aria-hidden="true" />
                            <p className="mt-1.5 text-[11px] leading-5 text-[#3B4766]">{item}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-start gap-2.5 rounded-[10px] border border-[#E4E7F0] bg-[#FBFAFF] px-3.5 py-2.5">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4FE0]"
                          aria-hidden="true"
                        />
                        <p className="text-[11px] leading-5 text-[#6B7694]">{active.caveats}</p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </ProductFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Free-First Commitments */}
      <section className="border-t border-[#EEF0F6] bg-white py-16 min-[900px]:py-24">
        <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
          <ScrollReveal>
            <ChapterLabel>01 / Honest boundaries</ChapterLabel>
            <div className="mt-4 flex flex-col justify-between gap-4 min-[900px]:flex-row min-[900px]:items-end">
              <h2 className="max-w-[680px] text-balance text-[30px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[42px]">
                No forced cloud lock-in just to run Desktop.
              </h2>
              <p className="max-w-[440px] text-[14px] leading-[1.7] text-[#3B4766]">
                Every mode respects your local database, settings, and privacy preferences across
                Windows, macOS, and Linux.
              </p>
            </div>
          </ScrollReveal>

          <StaggerGrid className="mt-10 grid gap-4 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
            {SECURITY_PRINCIPLES.map((item, idx) => (
              <StaggerCard
                key={item.title}
                className="rounded-[16px] border border-[#E4E7F0] bg-[#FBFAFF] p-5 transition-colors hover:border-[#6B4FE0]/40 hover:bg-white"
              >
                <span className="text-[11px] font-bold tracking-[0.14em] text-[#6B4FE0]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-[16px] font-bold text-[#0F1B3D]">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-[#3B4766]">{item.detail}</p>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Cpu, CreditCard, KeyRound, Layers, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from '@/components/marketing/motion-primitives';

type UsageModeKey = 'subscription' | 'credits' | 'byok' | 'local';
type IntervalKey = 'weekly' | 'monthly' | 'yearly';

const INTERVALS: { key: IntervalKey; label: string; tag?: string }[] = [
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly', tag: 'Popular' },
  { key: 'yearly', label: 'Yearly', tag: 'Long-term' },
];

const USAGE_MODES: Record<
  UsageModeKey,
  {
    label: string;
    icon: typeof Sparkles;
    badge: string;
    headline: string;
    description: string;
    combinesWith: string;
    included: string[];
    requirements: string[];
    ctaLabel: string;
    ctaHref: string;
    previewImage: string;
    previewLabel: string;
    previewCaption: string;
  }
> = {
  subscription: {
    label: 'Subscription',
    icon: Sparkles,
    badge: 'Standalone',
    headline: 'VEYRA-hosted AI with zero local or API setup',
    description:
      'Subscribe to use VEYRA-hosted AI services directly. You do not need to install local models or configure your own API key.',
    combinesWith: 'Standalone option — everything managed for you',
    included: [
      'VEYRA-hosted AI models & transcription',
      'Practice Studio & Live Copilot',
      'No API key or local runtime required',
      'Weekly, monthly & yearly billing options',
    ],
    requirements: [
      'Active VEYRA account & internet connection',
      'Regional plan availability via Platform',
    ],
    ctaLabel: 'View live regional pricing',
    ctaHref: '/pricing',
    previewImage: '/images/desktop/dashboard-overview.png',
    previewLabel: 'VEYRA Desktop workspace · Captured UI',
    previewCaption: 'Actual desktop screen',
  },
  credits: {
    label: 'Pay-As-You-Go Credits',
    icon: CreditCard,
    badge: 'Flexible usage',
    headline: 'Pay only for the AI usage you need',
    description:
      'Purchase credits when you want them and consume them only during active usage — ideal if you interview occasionally and prefer no recurring commitment.',
    combinesWith: 'Can be combined with Local AI (max 2 options active)',
    included: [
      'No recurring monthly subscription required',
      'Use VEYRA-hosted AI services on demand',
      'Combine with Local AI to save cloud credits',
      'Balance tracked in your VEYRA dashboard',
    ],
    requirements: [
      'VEYRA account & credit balance',
      'Credit rates & packs shown in Platform when published',
    ],
    ctaLabel: 'Check pricing & credits',
    ctaHref: '/pricing',
    previewImage: '/images/desktop/dashboard-overview.png',
    previewLabel: 'VEYRA Desktop workspace · Captured UI',
    previewCaption: 'Actual desktop screen',
  },
  byok: {
    label: 'Bring Your Own Key',
    icon: KeyRound,
    badge: 'Your provider',
    headline: 'Connect your own supported AI provider API key',
    description:
      'Use an API key from your own supported AI provider account so you pay your provider directly at their rates instead of relying on VEYRA-managed usage.',
    combinesWith: 'Can be combined with Local AI (max 2 options active)',
    included: [
      'Keys stored in OS-secured Desktop storage',
      'Direct billing with your chosen provider',
      'Switch between supported models in Desktop',
      'Combine with Local AI for hybrid workflows',
    ],
    requirements: [
      'API key from a provider supported in your Desktop release',
      'Subject to your provider account limits & terms',
    ],
    ctaLabel: 'Explore AI configuration',
    ctaHref: '/ai-configuration',
    previewImage: '/images/desktop/dashboard-overview.png',
    previewLabel: 'VEYRA Desktop workspace · Captured UI',
    previewCaption: 'Actual desktop screen',
  },
  local: {
    label: 'Local AI Models',
    icon: Cpu,
    badge: 'On your device',
    headline: 'Download and run supported models on your own computer',
    description:
      'Run compatible models and local Whisper transcription directly on your hardware for lower ongoing cost, local processing, and offline capability where supported.',
    combinesWith: 'Can be combined with Credits or BYOK (max 2 options active)',
    included: [
      'Hardware check recommends compatible models',
      'Local processing with reduced cloud dependence',
      'Offline operation when model & assets are installed',
      'Pair with Credits or BYOK for heavy tasks',
    ],
    requirements: [
      'Compatible CPU/RAM/GPU hardware (not every PC runs every model)',
      'Model download & local runtime setup in Desktop',
    ],
    ctaLabel: 'See hardware & local AI guide',
    ctaHref: '/ai-configuration',
    previewImage: '/images/desktop/dashboard-overview.png',
    previewLabel: 'VEYRA Desktop workspace · Captured UI',
    previewCaption: 'Actual desktop screen',
  },
};

export function PricingOptionsSection() {
  const [selected, setSelected] = useState<UsageModeKey>('subscription');
  const [interval, setInterval] = useState<IntervalKey>('monthly');
  const reduceMotion = useReducedMotion();
  const current = USAGE_MODES[selected];
  const Icon = current.icon;

  return (
    <section id="pricing" className="bg-[#F7F8FC] py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <ScrollReveal className="max-w-[720px]">
          <h2 className="text-balance text-[30px] font-bold leading-[1.15] tracking-tight text-[#0F1B3D] min-[900px]:text-[42px]">
            <span className="text-[#6B4FE0]">Flexible</span> AI &amp; Pricing Choices
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#3B4766]">
            Everyone&apos;s situation is different. Choose a standalone subscription, pay-as-you-go credits,
            your own API key, or local models on your computer — with at most two options active together.
          </p>
        </ScrollReveal>

        {/* Mode selector tabs with animated indicator */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-[#E4E7F0] pb-4" role="tablist" aria-label="AI and payment options">
          {(Object.keys(USAGE_MODES) as UsageModeKey[]).map((key) => {
            const mode = USAGE_MODES[key];
            const active = selected === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(key)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : 'border border-[#E4E7F0] bg-white text-[#3B4766] hover:border-[#6B4FE0] hover:text-[#0F1B3D]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pricing-mode-pill"
                    transition={{ type: 'spring', bounce: 0.18, duration: 0.4 }}
                    className="absolute inset-0 rounded-full bg-[#0B1330]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <mode.icon aria-hidden="true" className="h-4 w-4" />
                  {mode.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Left column: Interactive mode details */}
          <div className="rounded-[20px] border border-[#E4E7F0] bg-white p-6 shadow-[0_12px_32px_rgba(15,27,61,0.06)] sm:p-8 lg:col-span-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F2FF] text-[#6B4FE0]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-[#0F1B3D]">{current.label}</h3>
                      <p className="text-xs font-medium text-[#6B4FE0]">{current.badge}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E7F0] bg-[#F7F8FC] px-3 py-1 text-xs font-medium text-[#3B4766]">
                    <Layers aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                    {current.combinesWith}
                  </span>
                </div>

                {/* Weekly / Monthly / Yearly selector for Subscription */}
                {selected === 'subscription' && (
                  <div className="mt-5 space-y-2">
                    {INTERVALS.map((item) => {
                      const activeInterval = interval === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setInterval(item.key)}
                          className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                            activeInterval
                              ? 'border-[#0F1B3D] bg-[#F7F8FC] shadow-xs'
                              : 'border-[#E4E7F0] bg-white hover:border-[#6B4FE0]/50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                activeInterval ? 'border-[#6B4FE0] bg-[#6B4FE0]' : 'border-[#CBD5E1]'
                              }`}
                            >
                              {activeInterval && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                            </span>
                            <span className="text-sm font-semibold text-[#0F1B3D]">{item.label}</span>
                            {item.tag && (
                              <span className="rounded-full bg-[#F5F2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#5638C4]">
                                {item.tag}
                              </span>
                            )}
                          </div>
                          <span className="text-xs font-medium text-[#6B7694]">
                            Shown on Pricing page
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <p className="mt-5 text-base font-semibold text-[#0F1B3D]">{current.headline}</p>
                <p className="mt-2 text-sm leading-6 text-[#3B4766]">{current.description}</p>

                <div className="mt-6 grid gap-6 border-t border-[#E4E7F0] pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F1B3D]">
                      What you get
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {current.included.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#3B4766]">
                          <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#1F8A5B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7694]">
                      What is required
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {current.requirements.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#6B7694]">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9AA1B8]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link href={current.ctaHref} className="flex-1">
                    <Button className="h-11 w-full rounded-[12px] bg-[#6B4FE0] text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#5638C4]">
                      {current.ctaLabel} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button variant="outline" className="h-11 w-full rounded-[12px] border-[#E4E7F0] px-5 text-sm font-semibold text-[#0F1B3D] hover:border-[#6B4FE0] sm:w-auto">
                      Create account
                    </Button>
                  </Link>
                </div>
                <p className="mt-3 text-center text-xs text-[#6B7694]">
                  Regional subscription prices and credit packs load live from the VEYRA Platform when published.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right column: Dynamic Product Concept Preview + Combination Rules */}
          <div className="space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-white p-4 shadow-[0_12px_32px_rgba(15,27,61,0.06)]">
              <div className="mb-3 flex items-center justify-between px-2">
                <span className="text-xs font-semibold text-[#0F1B3D]">{current.previewLabel}</span>
                <span className="rounded-full bg-[#F5F2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#5638C4]">
                  {current.previewCaption}
                </span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.previewImage}
                  initial={reduceMotion ? false : { opacity: 0.4, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0.4 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden rounded-[12px] border border-[#E4E7F0]"
                >
                  <Image
                    src={current.previewImage}
                    alt={current.previewLabel}
                    width={1280}
                    height={720}
                    unoptimized
                    className="h-auto w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="rounded-[16px] border border-[#E4E7F0] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4FE0]">
                How combinations work
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-[#F7F8FC] p-3">
                  <p className="text-xs font-semibold text-[#0F1B3D]">Subscription</p>
                  <p className="mt-1 text-xs text-[#6B7694]">Standalone. No BYOK or local setup needed.</p>
                </div>
                <div className="rounded-xl bg-[#F7F8FC] p-3">
                  <p className="text-xs font-semibold text-[#0F1B3D]">Local + Credits</p>
                  <p className="mt-1 text-xs text-[#6B7694]">Run local models and use credits when needed.</p>
                </div>
                <div className="rounded-xl bg-[#F7F8FC] p-3">
                  <p className="text-xs font-semibold text-[#0F1B3D]">Local + BYOK</p>
                  <p className="mt-1 text-xs text-[#6B7694]">Combine local inference with your own API key.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

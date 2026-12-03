'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { ScrollReveal } from '@/components/marketing/motion-primitives';
import { Eyebrow } from '@/components/marketing/section-heading';

type FaqCategory = 'all' | 'features' | 'privacy' | 'pricing';

const FAQ_ITEMS: { category: Exclude<FaqCategory, 'all'>; q: string; a: string }[] = [
  {
    category: 'features',
    q: 'What is VEYRA?',
    a: 'VEYRA is a privacy-first AI interview copilot desktop application. It helps you prepare with your own CV, STAR stories, and role context, and can surface optional, labelled suggestions during supported sessions in VEYRA Desktop.',
  },
  {
    category: 'features',
    q: 'Is VEYRA a desktop app or a browser extension?',
    a: 'VEYRA runs as a native Desktop application for Windows, macOS, and Linux. Capture, permissions, local models, and provider credentials are managed in Desktop — this website is for information, downloads, and account management.',
  },
  {
    category: 'features',
    q: 'Does VEYRA support coding and system design interviews?',
    a: 'Yes. VEYRA Desktop includes dedicated Coding Mode and System Design views for breaking down problem statements, analyzing time and space complexity, and reviewing edge cases grounded in your context.',
  },
  {
    category: 'features',
    q: 'How does Practice Studio work?',
    a: 'In Practice Studio you select Behavioural, Technical, Case Study, or Mixed mode, set your target role and difficulty (Warm-up, Standard, or Challenging), optionally attach a job description, and review structured feedback after finishing.',
  },
  {
    category: 'features',
    q: 'Can I use my CV and project notes as context?',
    a: 'Yes. You can import your CV, project details, and notes into your local Documents library. VEYRA uses only the candidate context you authorize, and keeps confirmed facts distinct from AI suggestions.',
  },
  {
    category: 'privacy',
    q: 'Does VEYRA capture my microphone or screen automatically?',
    a: 'No. Microphone and screen capture are off by default. Nothing is captured until you explicitly start a session, and live status indicators show when capture is active, paused, or off.',
  },
  {
    category: 'privacy',
    q: 'Are AI suggestions ever presented as my confirmed experience?',
    a: 'No. VEYRA visually and functionally separates candidate-confirmed evidence from AI-generated suggestions so an unverified idea is never presented as your own experience.',
  },
  {
    category: 'privacy',
    q: 'How are Bring Your Own Key (BYOK) API keys stored?',
    a: 'In VEYRA Desktop, provider credentials are stored in OS-secured storage via Electron safeStorage, never in browser localStorage or renderer-accessible logs.',
  },
  {
    category: 'privacy',
    q: 'Can VEYRA run offline with local AI models?',
    a: 'When compatible local models and local Whisper transcription runtimes are downloaded and supported by your computer hardware, VEYRA can process inference locally with reduced or no external cloud calls.',
  },
  {
    category: 'pricing',
    q: 'What are the ways I can pay for or run AI in VEYRA?',
    a: 'VEYRA supports four flexible options: a standalone Subscription, Pay-As-You-Go Credits, Bring Your Own Key (BYOK), or Local AI models on your computer. You can combine at most two options at once (such as Local AI + Credits, or Local AI + BYOK).',
  },
  {
    category: 'pricing',
    q: 'Do I need an API key or local model if I subscribe?',
    a: 'No. The VEYRA Subscription is a standalone option with VEYRA-hosted AI included — you are never forced to configure local models or provide an external API key.',
  },
  {
    category: 'pricing',
    q: 'Can every computer run local AI models?',
    a: 'No. Local model performance depends on your CPU, RAM, and GPU. VEYRA Desktop includes a hardware readiness check to recommend compatible models and lets you use Cloud, Credits, or BYOK if your device cannot run a local model.',
  },
];

const CATEGORIES: { id: FaqCategory; label: string; count: number }[] = [
  { id: 'features', label: 'Features', count: FAQ_ITEMS.filter((i) => i.category === 'features').length },
  { id: 'privacy', label: 'Privacy', count: FAQ_ITEMS.filter((i) => i.category === 'privacy').length },
  { id: 'pricing', label: 'Pricing & AI', count: FAQ_ITEMS.filter((i) => i.category === 'pricing').length },
  { id: 'all', label: 'All questions', count: FAQ_ITEMS.length },
];

export function FaqSplitSection() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('features');
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQ_ITEMS[0]?.q ?? null);
  const reduceMotion = useReducedMotion();

  const visibleItems =
    activeCategory === 'all'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="faq" className="border-t border-[#E4E7F0] bg-white py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky column */}
          <ScrollReveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Eyebrow>09 / Questions</Eyebrow>
              <h2 className="mt-4 text-[32px] font-bold leading-[1.15] tracking-tight text-[#0F1B3D] min-[900px]:text-[40px]">
                Frequently Asked{' '}
                <span className="block text-[#6B4FE0]">Questions</span>
              </h2>

              <div className="mt-8 space-y-1.5" role="tablist" aria-label="FAQ categories">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveCategory(cat.id);
                        const first =
                          cat.id === 'all'
                            ? FAQ_ITEMS[0]?.q
                            : FAQ_ITEMS.find((i) => i.category === cat.id)?.q;
                        setOpenQuestion(first ?? null);
                      }}
                      className={`relative flex w-full max-w-[240px] items-center justify-between py-2 pl-4 pr-3 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-[#0F1B3D]'
                          : 'text-[#6B7694] hover:text-[#0F1B3D]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="faq-active-bar"
                          transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                          className="absolute bottom-1 left-0 top-1 w-0.5 rounded-full bg-[#6B4FE0]"
                        />
                      )}
                      <span>{cat.label}</span>
                      <span className="text-xs font-semibold text-[#9AA1B8]">{cat.count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 border-t border-[#E4E7F0] pt-6">
                <p className="text-xs text-[#6B7694]">Couldn&apos;t find what you were looking for?</p>
                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#6B4FE0] hover:underline"
                  >
                    Talk to us here <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/faq"
                    className="text-sm font-medium text-[#3B4766] hover:text-[#0F1B3D] hover:underline"
                  >
                    View full FAQ page
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right accordion column */}
          <div className="divide-y divide-[#E4E7F0] border-y border-[#E4E7F0] lg:col-span-7">
            {visibleItems.map((item) => {
              const isOpen = openQuestion === item.q;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                    className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
                  >
                    <span className="text-[17px] font-semibold leading-snug text-[#0F1B3D] sm:text-[19px]">
                      {item.q}
                    </span>
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#3B4766]">
                      {isOpen ? (
                        <Minus aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" />
                      ) : (
                        <Plus aria-hidden="true" className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 pr-8 text-sm leading-6 text-[#3B4766] sm:text-[15px]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

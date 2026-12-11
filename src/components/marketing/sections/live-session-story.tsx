'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Cpu,
  CreditCard,
  FileText,
  KeyRound,
  MicOff,
  MonitorOff,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/marketing/section-heading';

type PanelKey = 'context' | 'mode' | 'capture' | 'suggestion';

type Beat = {
  num: string;
  panel: PanelKey;
  title: string;
  body: string;
  panelTitle: string;
};

const BEATS: Beat[] = [
  {
    num: '01',
    panel: 'context',
    title: 'Your context, loaded and checked',
    body: 'Your CV, STAR stories and role notes live in the local Documents library. You decide what VEYRA can use, and confirmed facts stay separate from anything generated.',
    panelTitle: 'Candidate context',
  },
  {
    num: '02',
    panel: 'mode',
    title: 'You choose how AI runs',
    body: 'A standalone VEYRA-hosted subscription, pay-as-you-go credits, your own provider key, or local models on compatible hardware. At most two options stay active together.',
    panelTitle: 'AI mode',
  },
  {
    num: '03',
    panel: 'capture',
    title: 'Capture stays off until you start',
    body: 'Microphone and screen capture show as off until you press Start in Desktop. The status rail keeps you aware; usage limits come from your account and plan.',
    panelTitle: 'Capture status',
  },
  {
    num: '04',
    panel: 'suggestion',
    title: 'A labelled suggestion, never a claim',
    body: 'Suggestions are marked as AI-generated and grounded in the context you approved. Your verified experience stays visibly separate from an unverified idea.',
    panelTitle: 'Labelled guidance',
  },
];

function StoryBeat({
  beat,
  index,
  active,
  onActivate,
}: {
  beat: Beat;
  index: number;
  active: boolean;
  onActivate: (index: number) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });

  useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={active}
      aria-controls="live-session-demo"
      onClick={() => onActivate(index)}
      className={[
        'group relative w-full border-l-2 py-6 pl-6 pr-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veyra-indigo focus-visible:ring-offset-2 min-[700px]:py-8',
        active
          ? 'border-veyra-indigo bg-white/70'
          : 'border-border hover:border-veyra-indigo/50 hover:bg-white/40',
      ].join(' ')}
    >
      <span
        className={[
          'text-[11px] font-semibold tracking-[0.18em]',
          active ? 'text-veyra-indigo' : 'text-[#9AA1B8]',
        ].join(' ')}
      >
        {beat.num}
      </span>
      <h3
        className={[
          'mt-2 text-[20px] font-semibold leading-snug tracking-tight min-[900px]:text-[24px]',
          active ? 'text-veyra-navy' : 'text-[#3B4766]',
        ].join(' ')}
      >
        {beat.title}
      </h3>
      <p className="mt-2 max-w-[520px] text-[14px] leading-[1.7] text-[#6B7694] min-[900px]:text-[15px]">
        {beat.body}
      </p>
    </button>
  );
}

function ContextPanel() {
  const items = [
    { icon: FileText, label: 'CV', meta: 'Imported · confirmed' },
    { icon: Sparkles, label: '3 STAR stories', meta: 'Selected for this session' },
    { icon: FileText, label: 'Role notes', meta: 'Target role attached' },
  ];

  return (
    <div className="space-y-2.5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9AA1B8]">
        Session context
      </p>
      {items.map(({ icon: Icon, label, meta }) => (
        <div
          key={label}
          className="flex items-center gap-3 rounded-[10px] border border-border bg-white px-3.5 py-3"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-veyra-indigo-soft text-veyra-indigo">
            <Icon aria-hidden="true" className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-veyra-navy">{label}</span>
            <span className="block text-xs text-[#6B7694]">{meta}</span>
          </span>
          <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#1F8A5B]" />
        </div>
      ))}
      <p className="pt-1 text-xs leading-5 text-[#6B7694]">
        You review and authorise this context in Desktop before any session.
      </p>
    </div>
  );
}

function ModePanel() {
  const modes = [
    { icon: Sparkles, label: 'VEYRA-hosted', meta: 'Standalone subscription', active: true },
    { icon: CreditCard, label: 'Pay-as-you-go credits', meta: 'On-demand usage', active: false },
    { icon: KeyRound, label: 'Bring your own key', meta: 'OS-secured storage', active: false },
    { icon: Cpu, label: 'Local AI models', meta: 'On compatible hardware', active: false },
  ];

  return (
    <div className="space-y-2.5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9AA1B8]">
        Processing options · illustrative
      </p>
      {modes.map(({ icon: Icon, label, meta, active }) => (
        <div
          key={label}
          className={[
            'flex items-center gap-3 rounded-[10px] border px-3.5 py-3',
            active ? 'border-veyra-indigo/50 bg-veyra-indigo-soft' : 'border-border bg-white',
          ].join(' ')}
        >
          <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-veyra-indigo" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-veyra-navy">{label}</span>
            <span className="block text-xs text-[#6B7694]">{meta}</span>
          </span>
          <span
            aria-hidden="true"
            className={[
              'flex h-4 w-4 items-center justify-center rounded-full border',
              active ? 'border-veyra-indigo bg-veyra-indigo' : 'border-[#CBD5E1]',
            ].join(' ')}
          >
            {active ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
          </span>
        </div>
      ))}
      <p className="pt-1 text-xs leading-5 text-[#6B7694]">
        At most two options can be active together. Availability depends on your release, account and device.
      </p>
    </div>
  );
}

function CapturePanel() {
  const tiles = [
    { icon: MicOff, label: 'Microphone', value: 'Off' },
    { icon: MonitorOff, label: 'Screen capture', value: 'Off' },
    { icon: ShieldCheck, label: 'Session state', value: 'Not started' },
    { icon: Sparkles, label: 'Cloud allowance', value: 'From your plan' },
  ];

  return (
    <div className="space-y-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9AA1B8]">
        Live status rail · illustrative
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        {tiles.map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-[10px] border border-border bg-white px-3 py-3">
            <Icon aria-hidden="true" className="h-4 w-4 text-veyra-indigo" />
            <p className="mt-2 text-xs font-medium text-[#6B7694]">{label}</p>
            <p className="mt-0.5 text-sm font-semibold text-veyra-navy">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-[10px] border border-border bg-[#F7F8FC] px-3.5 py-3">
        <span className="text-xs font-medium text-[#3B4766]">Session clock</span>
        <span className="font-mono text-sm font-semibold tabular-nums text-veyra-navy">00:00</span>
      </div>
      <div className="inline-flex rounded-[10px] bg-veyra-indigo px-4 py-2 text-sm font-semibold text-white">
        Start capture
      </div>
      <p className="text-xs leading-5 text-[#6B7694]">
        Illustrative interface. This website never activates a microphone or captures a screen.
      </p>
    </div>
  );
}

function SuggestionPanel() {
  return (
    <div className="space-y-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9AA1B8]">
        Guidance · illustrative
      </p>
      <div className="rounded-[10px] border border-border bg-[#F7F8FC] px-3.5 py-3">
        <p className="text-[11px] font-medium text-[#6B7694]">Interviewer question</p>
        <p className="mt-1 text-sm font-medium leading-6 text-veyra-navy">
          “Tell me about a time you handled a production incident.”
        </p>
      </div>
      <div className="rounded-[10px] border border-veyra-indigo/30 bg-veyra-indigo-soft p-3.5">
        <div className="flex items-center gap-2">
          <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-veyra-indigo" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-veyra-indigo">
            AI suggestion · not your experience
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-veyra-navy">
          Frame the situation, the signal you triaged, your role in the fix, and the follow-up change.
        </p>
        <p className="mt-2 text-xs text-[#6B7694]">Grounded in: incident-response STAR story</p>
      </div>
      <div className="rounded-[10px] border border-border bg-white p-3.5">
        <div className="flex items-center gap-2">
          <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#1F8A5B]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1F8A5B]">
            Your confirmed experience
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-[#3B4766]">
          Only the facts you added and approved appear here — an unverified idea is never presented as yours.
        </p>
      </div>
    </div>
  );
}

function DemoPanel({ panel }: { panel: PanelKey }) {
  if (panel === 'mode') return <ModePanel />;
  if (panel === 'capture') return <CapturePanel />;
  if (panel === 'suggestion') return <SuggestionPanel />;
  return <ContextPanel />;
}

export function LiveSessionStorySection() {
  const [active, setActive] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());
  const activate = useCallback((index: number) => setActive(index), []);
  const current = BEATS[active] ?? BEATS[0]!;

  return (
    <section id="live-session" className="border-y border-border bg-[#F7F8FC] py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <SectionHeading
          eyebrow="02 / Inside VEYRA Desktop"
          title={
            <>
              One session, <span className="text-veyra-indigo">four deliberate moments</span>
            </>
          }
          description="See how candidate context, processing choice, capture controls and labelled guidance fit together — without a single claim about performance or detection."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="order-2 lg:order-1">
            {BEATS.map((beat, index) => (
              <StoryBeat
                key={beat.num}
                beat={beat}
                index={index}
                active={active === index}
                onActivate={activate}
              />
            ))}
          </div>

          <div className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-[20px] border border-border bg-white shadow-[0_20px_56px_rgba(15,27,61,0.10)]">
                <div className="flex items-center justify-between gap-3 border-b border-border bg-white px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="flex gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-sm bg-[#CBD5E1]" />
                      <span className="h-1.5 w-1.5 rounded-sm bg-[#CBD5E1]" />
                      <span className="h-1.5 w-1.5 rounded-sm bg-[#CBD5E1]" />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7694]">
                      VEYRA Desktop · Live Copilot
                    </span>
                  </div>
                  <span className="rounded-full border border-border bg-[#F7F8FC] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6B7694]">
                    Illustrative
                  </span>
                </div>

                <div className="min-h-[430px] bg-[#FBFAFF] p-5 min-[700px]:p-6">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.panel}
                      id="live-session-demo"
                      role="region"
                      aria-label={`Live Copilot demonstration: ${current.panelTitle}`}
                      initial={reduceMotion ? false : { opacity: 0, x: 18, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      exit={reduceMotion ? undefined : { opacity: 0, x: -14, filter: 'blur(4px)' }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <DemoPanel panel={current.panel} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-white px-4 py-3">
                  <span className="text-xs text-[#6B7694]">
                    Step {current.num} of 04 · {current.panelTitle}
                  </span>
                  <Link
                    href="/live-copilot"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-veyra-indigo hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veyra-indigo focus-visible:ring-offset-2"
                  >
                    Explore Live Copilot <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-4 rounded-[14px] border border-border bg-white p-4">
                <p className="text-xs leading-5 text-[#6B7694]">
                  Select a step to change the view. Capabilities and limits shown here are illustrative;
                  VEYRA Desktop displays the options configured for your release and account.
                </p>
                <Link href="/how-it-works" className="mt-3 inline-block">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-9 rounded-[10px] border-border px-4 text-xs font-semibold text-veyra-navy hover:border-veyra-indigo hover:text-veyra-indigo"
                  >
                    See the full workflow
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

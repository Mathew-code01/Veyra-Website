'use client';

import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Cloud,
  Cpu,
  FileText,
  KeyRound,
  Laptop,
  Mail,
  Mic,
  Monitor,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react';
import { ChapterLabel, StatusChip } from '@/components/marketing/product/chrome';

const STEPS = [
  {
    id: 'install',
    label: 'Download & install',
    title: 'Start with the desktop app',
    body: 'VEYRA is a desktop application. Choose the build published for your operating system, install it, and open the workspace.',
    panel: 'install',
  },
  {
    id: 'signin',
    label: 'Sign in',
    title: 'Connect your account',
    body: 'Authentication opens in your system browser and returns to Desktop. Verify your email before relying on account-linked features.',
    panel: 'signin',
  },
  {
    id: 'ai',
    label: 'Configure AI',
    title: 'Choose how intelligence runs',
    body: 'Select a VEYRA-hosted option, connect a supported provider with your own key, or use a compatible local model — where your build supports it.',
    panel: 'ai',
  },
  {
    id: 'context',
    label: 'Add context',
    title: 'Give the answers your evidence',
    body: 'Add the CV, projects, role notes and STAR stories you want VEYRA to use. You choose what is included and can review it before a session.',
    panel: 'context',
  },
  {
    id: 'permissions',
    label: 'Grant permissions',
    title: 'Decide what VEYRA may access',
    body: 'Microphone, screen capture and notifications are requested transparently. They are optional, off by default, and can be changed later.',
    panel: 'permissions',
  },
  {
    id: 'mode',
    label: 'Choose a mode',
    title: 'Set the interview context',
    body: 'Pick the mode that matches the conversation: behavioural, technical, case study, mixed, or another mode available in your build.',
    panel: 'mode',
  },
] as const;

function InstallPanel() {
  return (
    <div>
      <div className="overflow-hidden rounded-[12px] border border-[#E4E7F0] bg-[#F7F8FC]">
        <Image
          src="/images/desktop/onboarding.png"
          alt="Captured VEYRA Desktop first-time setup screen with sign-in and a visible capture-control note"
          width={1440}
          height={960}
          unoptimized
          className="h-auto w-full object-cover object-top"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {['Windows', 'macOS', 'Linux'].map((platform) => (
          <span key={platform} className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E7F0] bg-white px-2.5 py-1 text-[9px] font-semibold text-[#3B4766]">
            <Laptop aria-hidden="true" className="h-3 w-3 text-[#6B4FE0]" />
            {platform}
          </span>
        ))}
        <span className="text-[9px] text-[#9AA1B8]">Published builds only · see Download</span>
      </div>
    </div>
  );
}

function SignInPanel() {
  return (
    <div className="rounded-[12px] border border-[#E4E7F0] bg-white p-4">
      <div className="flex items-center gap-2 border-b border-[#EEF0F6] pb-3">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#F5F2FF] text-[#6B4FE0]">
          <UserRound aria-hidden="true" className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="text-[11px] font-semibold text-[#0F1B3D]">Sign in to VEYRA</p>
          <p className="text-[9px] text-[#6B7694]">System browser · returns to Desktop</p>
        </div>
      </div>
      <div className="mt-4 space-y-2.5">
        <div>
          <p className="mb-1 text-[9px] font-semibold text-[#3B4766]">Email</p>
          <div className="flex h-9 items-center gap-2 rounded-md border border-[#E4E7F0] bg-[#F7F8FC] px-3 text-[10px] text-[#9AA1B8]">
            <Mail aria-hidden="true" className="h-3.5 w-3.5" />
            you@example.com
          </div>
        </div>
        <div className="flex h-9 items-center justify-center rounded-md bg-[#6B4FE0] text-[10px] font-semibold text-white">
          Continue with email
        </div>
        <div className="flex items-start gap-2 rounded-md border border-[#6B4FE0]/20 bg-[#F5F2FF] px-2.5 py-2">
          <ShieldCheck aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0 text-[#6B4FE0]" />
          <p className="text-[9px] leading-4 text-[#5638C4]">
            Verify your email before account-linked features are used. Authentication never happens
            inside this marketing page.
          </p>
        </div>
      </div>
    </div>
  );
}

function AiPanel() {
  return (
    <div className="space-y-2">
      {[
        { icon: Cloud, title: 'VEYRA Cloud', body: 'Hosted offer where available', active: true },
        { icon: KeyRound, title: 'Bring your own key', body: 'Use a supported provider account', active: false },
        { icon: Cpu, title: 'Local / hybrid', body: 'Compatible model on your device', active: false },
      ].map(({ icon: Icon, title, body, active }) => (
        <div key={title} className={`flex items-center gap-3 rounded-[10px] border px-3 py-2.5 ${active ? 'border-[#6B4FE0]/35 bg-[#F5F2FF]' : 'border-[#E4E7F0] bg-white'}`}>
          <span className={`grid h-7 w-7 place-items-center rounded-md ${active ? 'bg-white text-[#6B4FE0]' : 'bg-[#F7F8FC] text-[#6B7694]'}`}>
            <Icon aria-hidden="true" className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold text-[#0F1B3D]">{title}</p>
            <p className="text-[9px] text-[#6B7694]">{body}</p>
          </div>
          <span className={`h-3.5 w-3.5 rounded-full border ${active ? 'border-[#6B4FE0] bg-[#6B4FE0]' : 'border-[#CBD5E1]'}`} aria-hidden="true" />
        </div>
      ))}
      <p className="pt-1 text-[9px] leading-4 text-[#9AA1B8]">
        Availability depends on release, account, provider support and device capability.
      </p>
    </div>
  );
}

function ContextPanel() {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">Documents</p>
        <span className="rounded-full border border-[#E4E7F0] bg-white px-2 py-0.5 text-[8px] font-semibold text-[#6B7694]">Private to this profile</span>
      </div>
      <div className="mt-2.5 space-y-2">
        {[
          { name: 'Resume.pdf', meta: 'CV · processed', status: 'Ready' },
          { name: 'Project Atlas.md', meta: 'Project · release conflict', status: 'Ready' },
          { name: 'STAR stories.txt', meta: '3 stories · selected', status: 'Ready' },
        ].map((file) => (
          <div key={file.name} className="flex items-center gap-2.5 rounded-[9px] border border-[#E4E7F0] bg-white px-3 py-2">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-[#F5F2FF] text-[#6B4FE0]">
              <FileText aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-semibold text-[#0F1B3D]">{file.name}</p>
              <p className="truncate text-[9px] text-[#6B7694]">{file.meta}</p>
            </div>
            <StatusChip tone="confirmed">{file.status}</StatusChip>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex items-center justify-center rounded-[9px] border border-dashed border-[#CBD5E1] bg-[#F7F8FC] px-3 py-2.5 text-[9px] font-semibold text-[#6B7694]">
        Add a document
      </div>
      <p className="mt-2.5 text-[9px] leading-4 text-[#9AA1B8]">
        You review what is attached. Remove anything you do not want used in a session.
      </p>
    </div>
  );
}

function PermissionsPanel() {
  return (
    <div className="space-y-2">
      {[
        { icon: Mic, label: 'Microphone', body: 'Speech input for supported sessions', on: false },
        { icon: Monitor, label: 'Screen capture', body: 'A window or display you choose', on: false },
        { icon: ShieldCheck, label: 'Notifications', body: 'Session and account updates', on: true },
      ].map(({ icon: Icon, label, body, on }) => (
        <div key={label} className="flex items-center gap-3 rounded-[10px] border border-[#E4E7F0] bg-white px-3 py-2.5">
          <span className={`grid h-7 w-7 place-items-center rounded-md ${on ? 'bg-[#E6F5EE] text-[#1F8A5B]' : 'bg-[#F7F8FC] text-[#6B7694]'}`}>
            <Icon aria-hidden="true" className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold text-[#0F1B3D]">{label}</p>
            <p className="text-[9px] text-[#6B7694]">{body}</p>
          </div>
          <span className={`relative inline-flex h-5 w-9 items-center rounded-full border ${on ? 'border-[#1F8A5B]/40 bg-[#1F8A5B]' : 'border-[#E4E7F0] bg-[#F1F3F8]'}`} aria-hidden="true">
            <span className={`h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform ${on ? 'translate-x-[18px]' : 'translate-x-[3px]'}`} />
          </span>
        </div>
      ))}
      <p className="pt-1 text-[9px] leading-4 text-[#9AA1B8]">
        Capture permissions are off by default. You can skip or revoke them; the Desktop app shows the
        current state during a session.
      </p>
    </div>
  );
}

function ModePanel() {
  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Behavioural', body: 'Structured stories', active: true },
          { label: 'Technical', body: 'Reasoning and trade-offs', active: false },
          { label: 'Case study', body: 'Structured problem solving', active: false },
          { label: 'Mixed', body: 'A varied question set', active: false },
        ].map(({ label, body, active }) => (
          <div key={label} className={`rounded-[9px] border px-3 py-2.5 ${active ? 'border-[#6B4FE0]/40 bg-[#F5F2FF]' : 'border-[#E4E7F0] bg-white'}`}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-semibold text-[#0F1B3D]">{label}</p>
              {active && <Check aria-hidden="true" className="h-3 w-3 text-[#6B4FE0]" />}
            </div>
            <p className="mt-0.5 text-[9px] text-[#6B7694]">{body}</p>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-3 rounded-[9px] border border-[#E4E7F0] bg-[#F7F8FC] px-3 py-2.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
          <span className="text-[9px] font-medium text-[#3B4766]">Difficulty and question count are set per session.</span>
        </div>
        <span className="hidden rounded-md bg-[#6B4FE0] px-2 py-1 text-[8px] font-semibold text-white min-[420px]:inline">Start practice</span>
      </div>
      <p className="mt-2.5 text-[9px] leading-4 text-[#9AA1B8]">
        Supported modes and question types depend on your Desktop release and configuration.
      </p>
    </div>
  );
}

const PANELS: Record<string, () => JSX.Element> = {
  install: InstallPanel,
  signin: SignInPanel,
  ai: AiPanel,
  context: ContextPanel,
  permissions: PermissionsPanel,
  mode: ModePanel,
};

export function OnboardingJourney() {
  const [active, setActive] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());
  const step = STEPS[active] ?? STEPS[0]!;
  const Panel = PANELS[step.panel] ?? InstallPanel;

  return (
    <section id="getting-started" className="scroll-mt-24 border-t border-[#EEF0F6] bg-white py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>01 / Getting started</ChapterLabel>
            <h2 className="mt-4 max-w-[720px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              Six deliberate steps before the first question.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            Setup is part of the product, not a formality. Each step keeps a choice in your hands:
            what to install, how AI runs, which context is attached, and what capture is allowed.
          </p>
        </div>

        <div className="mt-9 grid gap-4 min-[980px]:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div className="rounded-[16px] border border-[#E4E7F0] bg-[#F7F8FC] p-3 min-[700px]:p-4">
            <div className="flex items-center justify-between gap-3 px-1 pb-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">Onboarding</span>
              <span className="text-[10px] font-semibold tabular-nums text-[#9AA1B8]">
                {String(active + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
              </span>
            </div>

            <div className="space-y-1.5">
              {STEPS.map((item, index) => {
                const selected = index === active;
                const complete = index < active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={selected}
                    className={[
                      'flex w-full items-start gap-3 rounded-[10px] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2',
                      selected
                        ? 'border-[#6B4FE0]/35 bg-white shadow-[0_8px_22px_rgba(15,27,61,0.06)]'
                        : 'border-transparent hover:border-[#E4E7F0] hover:bg-white/70',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[9px] font-bold',
                        selected
                          ? 'bg-[#6B4FE0] text-white'
                          : complete
                            ? 'bg-[#E6F5EE] text-[#1F8A5B]'
                            : 'bg-[#E9ECF3] text-[#6B7694]',
                      ].join(' ')}
                    >
                      {complete ? <Check aria-hidden="true" className="h-3 w-3" /> : String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-[12px] font-semibold ${selected ? 'text-[#0F1B3D]' : 'text-[#3B4766]'}`}>{item.label}</span>
                      <span className="mt-0.5 block text-[9px] leading-4 text-[#9AA1B8]">{item.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-[10px] border border-[#E4E7F0] bg-white px-3 py-2.5">
              <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9AA1B8]">Selected step</p>
              <p className="mt-1 text-[10px] leading-4 text-[#3B4766]">{step.body}</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[16px] border border-[#E4E7F0] bg-white shadow-[0_18px_50px_rgba(15,27,61,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF0F6] px-4 py-3 min-[700px]:px-5">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#E4E7F0]" />
                  <span className="h-2 w-2 rounded-full bg-[#E4E7F0]" />
                  <span className="h-2 w-2 rounded-full bg-[#E4E7F0]" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                  VEYRA Desktop · {step.label}
                </span>
              </div>
              <StatusChip tone="ai">Illustrative</StatusChip>
            </div>

            <div className="p-4 min-[700px]:p-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0.4, y: -6 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Panel />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-2 border-t border-[#EEF0F6] bg-[#FBFAFF] px-4 py-3 min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between min-[700px]:px-5">
              <p className="text-[10px] leading-4 text-[#6B7694]">
                {step.title}. {step.body}
              </p>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActive((current) => Math.max(0, current - 1))}
                  disabled={active === 0}
                  className="rounded-md border border-[#E4E7F0] bg-white px-2.5 py-1.5 text-[9px] font-semibold text-[#3B4766] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setActive((current) => Math.min(STEPS.length - 1, current + 1))}
                  disabled={active === STEPS.length - 1}
                  className="inline-flex items-center gap-1 rounded-md bg-[#6B4FE0] px-2.5 py-1.5 text-[9px] font-semibold text-white disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
                >
                  Next <ArrowRight aria-hidden="true" className="h-2.5 w-2.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

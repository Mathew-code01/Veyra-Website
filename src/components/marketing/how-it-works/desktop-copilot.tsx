'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CirclePause,
  Ear,
  EyeOff,
  Mic,
  MousePointerClick,
  Pause,
  Send,
  Sparkles,
  Square,
} from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';
import { DesktopStage } from '@/components/marketing/product/desktop-stage';
import { CopilotOverlay, type OverlayState } from '@/components/marketing/product/copilot-overlay';

const STATES: {
  id: OverlayState;
  label: string;
  icon: typeof Mic;
  summary: string;
  detail: string;
  micOn: boolean;
  screenOn: boolean;
}[] = [
  {
    id: 'idle',
    label: 'Ready',
    icon: MousePointerClick,
    summary: 'Capture off',
    detail: 'The overlay is open but nothing is being captured. You can type a question manually or start a supported session when you are ready.',
    micOn: false,
    screenOn: false,
  },
  {
    id: 'listening',
    label: 'Listening',
    icon: Ear,
    summary: 'Microphone on',
    detail: 'Speech is transcribed into a visible transcript. The microphone state stays on screen, and you can stop at any time.',
    micOn: true,
    screenOn: false,
  },
  {
    id: 'thinking',
    label: 'Preparing',
    icon: Sparkles,
    summary: 'Matching context',
    detail: 'A question is detected and VEYRA looks for the relevant, candidate-confirmed evidence in the context you attached.',
    micOn: true,
    screenOn: false,
  },
  {
    id: 'answer',
    label: 'Suggestion',
    icon: Send,
    summary: 'Labelled draft',
    detail: 'A suggestion appears, marked as AI output and grounded in your sources. It is never presented as your experience until you decide to use it.',
    micOn: true,
    screenOn: false,
  },
  {
    id: 'paused',
    label: 'Paused',
    icon: Pause,
    summary: 'Everything stopped',
    detail: 'Capture and generation stop. The last suggestion stays visible so you can read it, but nothing new is captured or produced.',
    micOn: false,
    screenOn: false,
  },
];

export function DesktopCopilot() {
  const [active, setActive] = useState<OverlayState>('idle');
  const reduceMotion = Boolean(useReducedMotion());
  const current = STATES.find((state) => state.id === active) ?? STATES[0]!;

  return (
    <section id="copilot" className="scroll-mt-24 border-t border-[#EEF0F6] bg-[#F7F8FC] py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>04 / The desktop copilot</ChapterLabel>
            <h2 className="mt-4 max-w-[760px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              A quiet overlay beside the conversation.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            The copilot sits on your desktop, not inside the interviewer’s call. Step through its
            states below to see what is visible at each moment — and what it never does.
          </p>
        </div>

        <div className="mt-9 grid gap-5 min-[980px]:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] min-[980px]:items-start">
          <div className="rounded-[16px] border border-[#E4E7F0] bg-white p-4 min-[700px]:p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                Overlay states
              </span>
              <span className="text-[10px] font-semibold tabular-nums text-[#9AA1B8]">
                {String(STATES.findIndex((state) => state.id === active) + 1).padStart(2, '0')} /{' '}
                {String(STATES.length).padStart(2, '0')}
              </span>
            </div>

            <div className="mt-3 space-y-1.5" role="group" aria-label="Step through copilot overlay states">
              {STATES.map(({ id, label, icon: Icon, summary }) => {
                const selected = id === active;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(id)}
                    className={[
                      'flex w-full items-center gap-3 rounded-[10px] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2',
                      selected
                        ? 'border-[#6B4FE0]/35 bg-[#F5F2FF]'
                        : 'border-transparent hover:border-[#E4E7F0] hover:bg-[#FBFAFF]',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'grid h-7 w-7 shrink-0 place-items-center rounded-lg border',
                        selected
                          ? 'border-[#6B4FE0]/25 bg-white text-[#6B4FE0]'
                          : 'border-[#E4E7F0] bg-[#F7F8FC] text-[#6B7694]',
                      ].join(' ')}
                    >
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-[12px] font-semibold ${selected ? 'text-[#0F1B3D]' : 'text-[#3B4766]'}`}>
                        {label}
                      </span>
                      <span className="mt-0.5 block text-[9px] text-[#9AA1B8]">{summary}</span>
                    </span>
                    {selected && <span className="h-1.5 w-1.5 rounded-full bg-[#6B4FE0]" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-[10px] border border-[#E4E7F0] bg-[#F7F8FC] px-3.5 py-3">
              <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">In this state</p>
              <p className="mt-1 text-[11px] leading-5 text-[#3B4766]">{current.detail}</p>
            </div>

            <div className="mt-3 grid gap-1.5">
              {[
                { icon: EyeOff, label: 'Does not join the call' },
                { icon: Send, label: 'Does not send anything for you' },
                { icon: Square, label: 'Stops completely when you stop' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-[10px] font-medium text-[#59627B]">
                  <span className="grid h-5 w-5 place-items-center rounded-md bg-[#F5F2FF] text-[#6B4FE0]">
                    <Icon aria-hidden="true" className="h-2.5 w-2.5" />
                  </span>
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div>
            <DesktopStage
              context="video"
              label="Illustrative desktop · no capture active"
              className="shadow-[0_26px_70px_rgba(15,27,61,0.14)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.99 }}
                  transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <CopilotOverlay
                    state={active}
                    compact
                    micOn={current.micOn}
                    screenOn={current.screenOn}
                    voiceOn={active === 'answer'}
                  />
                </motion.div>
              </AnimatePresence>
            </DesktopStage>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#6B7694]">
                <CirclePause aria-hidden="true" className="h-3 w-3 text-[#6B4FE0]" />
                Every state is reachable from the overlay
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#6B7694]">
                <Mic aria-hidden="true" className="h-3 w-3 text-[#6B4FE0]" />
                This page cannot access your microphone
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

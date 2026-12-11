'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Braces, Eye, Globe, LayoutGrid, MonitorOff, ShieldCheck, Video } from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';
import { DesktopStage, type DesktopContext } from '@/components/marketing/product/desktop-stage';
import { CopilotOverlay } from '@/components/marketing/product/copilot-overlay';

const CONTEXTS: {
  id: DesktopContext;
  label: string;
  meta: string;
  icon: typeof Video;
  description: string;
}[] = [
  {
    id: 'video',
    label: 'Video interview',
    meta: 'Call window',
    icon: Video,
    description: 'A video call is on screen. VEYRA sits above it as a separate, visible overlay — it does not join the call or hide itself.',
  },
  {
    id: 'code',
    label: 'Coding assessment',
    meta: 'Editor + tests',
    icon: Braces,
    description: 'A code editor and test runner are on screen. VEYRA can work with the question you authorise, alongside your own project context.',
  },
  {
    id: 'browser',
    label: 'Browser assessment',
    meta: 'Question page',
    icon: Globe,
    description: 'A browser-based assessment is open. You can use manual input or a supported capture session; the browser tab itself is not modified.',
  },
  {
    id: 'design',
    label: 'Portfolio review',
    meta: 'Design canvas',
    icon: LayoutGrid,
    description: 'A portfolio or design tool is open. VEYRA helps you frame the story around your work, grounded in the context you provide.',
  },
];

const PRINCIPLES = [
  {
    icon: Eye,
    title: 'Designed for the whole desktop',
    body: 'The copilot is a desktop overlay, not a browser extension. It is intended to stay available across the applications your interview already uses.',
  },
  {
    icon: MonitorOff,
    title: 'No dedicated integration claimed',
    body: 'VEYRA does not need a plugin inside every third-party app. It works with the screen context you explicitly permit — and shows when capture is active.',
  },
  {
    icon: ShieldCheck,
    title: 'Every session is your choice',
    body: 'Microphone and screen capture start off. You choose when to start, pause, hide or stop, and the overlay keeps the current state visible.',
  },
];

export function SystemWideSection() {
  const [active, setActive] = useState<DesktopContext>('video');
  const reduceMotion = Boolean(useReducedMotion());
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = CONTEXTS.find((context) => context.id === active) ?? CONTEXTS[0]!;
  const currentIndex = CONTEXTS.findIndex((context) => context.id === active);

  const moveFocus = (nextIndex: number) => {
    const bounded = (nextIndex + CONTEXTS.length) % CONTEXTS.length;
    setActive(CONTEXTS[bounded]!.id);
    tabRefs.current[bounded]?.focus();
  };

  return (
    <section id="system-wide" className="scroll-mt-24 border-t border-[#EEF0F6] bg-white py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>01 / Beyond the browser tab</ChapterLabel>
            <h2 className="mt-4 max-w-[680px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              Your interview does not happen in one window.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            Video calls, code editors, browser assessments and design tools all look different. VEYRA
            is built to sit above the desktop environment, so the assistance follows the conversation —
            not a single tab.
          </p>
        </div>

        <div className="mt-9" role="group" aria-label="Choose a desktop context">
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CONTEXTS.map(({ id, label, meta, icon: Icon }, index) => {
              const selected = id === active;
              return (
                <button
                  key={id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  aria-pressed={selected}
                  aria-controls="system-wide-stage"
                  onClick={() => setActive(id)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowRight') {
                      event.preventDefault();
                      moveFocus(currentIndex + 1);
                    }
                    if (event.key === 'ArrowLeft') {
                      event.preventDefault();
                      moveFocus(currentIndex - 1);
                    }
                  }}
                  className={[
                    'group flex shrink-0 items-center gap-2.5 rounded-[10px] border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2',
                    selected
                      ? 'border-[#6B4FE0]/35 bg-[#F5F2FF] text-[#0F1B3D]'
                      : 'border-[#E4E7F0] bg-white text-[#3B4766] hover:border-[#C9BFF4] hover:bg-[#FBFAFF]',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'grid h-7 w-7 place-items-center rounded-md border',
                      selected ? 'border-[#6B4FE0]/25 bg-white text-[#6B4FE0]' : 'border-[#E4E7F0] bg-[#F7F8FC] text-[#6B7694]',
                    ].join(' ')}
                  >
                    <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block text-[12px] font-semibold leading-tight">{label}</span>
                    <span className="mt-0.5 block text-[10px] text-[#6B7694]">{meta}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid gap-5 min-[1024px]:grid-cols-12 min-[1024px]:items-stretch">
          <div id="system-wide-stage" className="min-w-0 min-[1024px]:col-span-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0.4 }}
                transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <DesktopStage context={active}>
                  <CopilotOverlay state="answer" compact micOn={false} screenOn={false} mode="Behavioural" />
                </DesktopStage>
              </motion.div>
            </AnimatePresence>
            <p className="mt-3 text-[11px] leading-5 text-[#6B7694]">
              Illustrative desktop and application surfaces. VEYRA does not claim a dedicated
              integration with any third-party product shown, and no screen content is captured by
              this page.
            </p>
          </div>

          <div className="flex min-w-0 flex-col justify-between rounded-[16px] border border-[#E4E7F0] bg-[#F7F8FC] p-5 min-[700px]:p-6 min-[1024px]:col-span-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9AA1B8]">
                Selected context
              </span>
              <h3 className="mt-2 text-[22px] font-bold tracking-tight text-[#0F1B3D]">{current.label}</h3>
              <p className="mt-2.5 text-[13px] leading-6 text-[#3B4766]">{current.description}</p>

              <div className="mt-5 space-y-2.5 border-t border-[#E4E7F0] pt-4">
                {[
                  'Visible capture state at all times',
                  'Manual question path when capture is off',
                  'Pause, hide and stop under your control',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6B4FE0]" />
                    <span className="text-[12px] leading-5 text-[#3B4766]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-[10px] border border-[#E4E7F0] bg-white px-3.5 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B7694]">Availability</p>
              <p className="mt-1 text-[11px] leading-5 text-[#3B4766]">
                Capture methods and supported contexts vary by Desktop release, operating system and
                granted permissions. Check the options shown in your build.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-0 border-y border-[#E4E7F0] min-[820px]:grid-cols-3">
          {PRINCIPLES.map(({ icon: Icon, title, body }, index) => (
            <div
              key={title}
              className={[
                'px-1 py-6 min-[820px]:px-6 min-[820px]:py-7',
                index > 0 ? 'border-t border-[#E4E7F0] min-[820px]:border-l min-[820px]:border-t-0' : '',
              ].join(' ')}
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#F5F2FF] text-[#6B4FE0]">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <span className="text-[10px] font-semibold tracking-[0.16em] text-[#9AA1B8]">0{index + 1}</span>
              </div>
              <h3 className="mt-4 text-[15px] font-semibold text-[#0F1B3D]">{title}</h3>
              <p className="mt-2 text-[13px] leading-6 text-[#3B4766]">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

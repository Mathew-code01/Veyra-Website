'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Braces,
  Check,
  LayoutGrid,
  MessageSquare,
  MicOff,
  Network,
  PenLine,
  ShieldCheck,
} from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const SCENARIOS = [
  {
    id: 'behavioural',
    label: 'Behavioural',
    icon: MessageSquare,
    room: 'Video call',
    question: 'Tell me about a time you disagreed with a decision.',
    frame: 'STAR',
    moments: [
      { title: 'The question lands', body: 'A video call is open. You press start when the round begins.' },
      { title: 'The overlay reads it', body: 'The question is transcribed, or typed if the mic is off.' },
      { title: 'A frame appears', body: 'Situation, Task, Action, Result — with your own project attached.' },
      { title: 'You answer', body: 'You speak in your own words. VEYRA does not speak for you.' },
    ],
    guard: 'Your evidence stays in the overlay; the interviewer only hears you.',
  },
  {
    id: 'coding',
    label: 'Coding',
    icon: Braces,
    room: 'Editor + tests',
    question: 'Find the longest substring without repeating characters.',
    frame: 'Approach → complexity',
    moments: [
      { title: 'The prompt opens', body: 'An editor and test runner are on screen in the assessment.' },
      { title: 'Constraints are named', body: 'Input shape, edge cases and expected complexity are surfaced.' },
      { title: 'A reasoning frame appears', body: 'A labelled suggestion outlines an approach — not a finished submission.' },
      { title: 'You write the code', body: 'You type, test and explain. VEYRA does not type into the assessment.' },
    ],
    guard: 'Nothing is pasted into the editor. The suggestion is a reference you can ignore.',
  },
  {
    id: 'system',
    label: 'System design',
    icon: Network,
    room: 'Whiteboard',
    question: 'Design a notification system for 10 million users.',
    frame: 'Requirements → trade-offs',
    moments: [
      { title: 'The brief is given', body: 'A shared whiteboard is open and the interviewer sets the scope.' },
      { title: 'Assumptions are listed', body: 'Scale, delivery guarantees and failure modes are made explicit.' },
      { title: 'A structure appears', body: 'A labelled outline of components and trade-offs sits beside the board.' },
      { title: 'You lead the design', body: 'You draw, defend and revise. The thinking stays yours.' },
    ],
    guard: 'The outline is illustrative. It does not claim to know the interviewer’s rubric.',
  },
  {
    id: 'case',
    label: 'Case study',
    icon: BarChart3,
    room: 'Business brief',
    question: 'Activation dropped 15% last quarter. What would you do?',
    frame: 'Hypothesis → recommendation',
    moments: [
      { title: 'The case is presented', body: 'A business prompt and some figures are shared on screen.' },
      { title: 'The question is scoped', body: 'Segments, timeframe and the decision owner are clarified first.' },
      { title: 'A framework appears', body: 'A labelled structure for diagnosis and recommendation is shown.' },
      { title: 'You make the call', body: 'You choose the hypothesis, the data and the recommendation.' },
    ],
    guard: 'Example figures only. VEYRA does not invent company data or a guaranteed answer.',
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    icon: LayoutGrid,
    room: 'Design review',
    question: 'Walk me through a project you are proud of.',
    frame: 'Intent → trade-off → outcome',
    moments: [
      { title: 'Your work is shared', body: 'A portfolio or design file is open during the review.' },
      { title: 'The story is framed', body: 'Intent, constraints and iteration are separated from the visuals.' },
      { title: 'Evidence is attached', body: 'The artefacts and outcomes you actually shipped are surfaced.' },
      { title: 'You present it', body: 'You narrate the work and answer follow-ups yourself.' },
    ],
    guard: 'Your portfolio remains yours. The overlay never edits or uploads it.',
  },
  {
    id: 'writing',
    label: 'Communication',
    icon: PenLine,
    room: 'Written exercise',
    question: 'Explain a technical decision to a non-technical stakeholder.',
    frame: 'Clarity → structure',
    moments: [
      { title: 'The brief arrives', body: 'A written exercise is open in the assessment window.' },
      { title: 'The audience is named', body: 'Who is reading, and what decision they need, is made explicit.' },
      { title: 'A structure appears', body: 'A labelled outline for a clearer explanation is suggested.' },
      { title: 'You write it', body: 'You draft and edit. The voice and the facts stay yours.' },
    ],
    guard: 'The draft is a reference. You review every sentence before it leaves the overlay.',
  },
] as const;

export function ScenarioSwitcher() {
  const [active, setActive] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());
  const current = SCENARIOS[active] ?? SCENARIOS[0]!;
  const Icon = current.icon;

  return (
    <section id="scenarios" className="scroll-mt-24 border-t border-[#EEF0F6] bg-white py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>05 / Different interview scenarios</ChapterLabel>
            <h2 className="mt-4 max-w-[760px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              One overlay. Very different rooms.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            A behavioural round, a live editor and a design review ask for different kinds of
            thinking. The flow stays the same; the frame changes with the room.
          </p>
        </div>

        <div className="mt-9">
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Choose an interview scenario">
            {SCENARIOS.map(({ id, label, icon: TabIcon }, index) => {
              const selected = index === active;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(index)}
                  className={[
                    'inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2',
                    selected
                      ? 'border-[#6B4FE0]/35 bg-[#F5F2FF] text-[#5638C4]'
                      : 'border-[#E4E7F0] bg-white text-[#6B7694] hover:border-[#C9BFF4] hover:text-[#0F1B3D]',
                  ].join(' ')}
                >
                  <TabIcon aria-hidden="true" className="h-3.5 w-3.5" />
                  {label}
                </button>
              );
            })}
          </div>

          <div className="mt-3 overflow-hidden rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FC] shadow-[0_18px_50px_rgba(15,27,61,0.07)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid gap-0 min-[980px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                  <div className="border-b border-[#E4E7F0] bg-white p-5 min-[700px]:p-6 min-[980px]:border-b-0 min-[980px]:border-r">
                    <div className="flex items-center gap-2">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#F5F2FF] text-[#6B4FE0]">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">
                          {current.room}
                        </p>
                        <p className="text-[12px] font-semibold text-[#0F1B3D]">{current.label} round</p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-[12px] border border-[#E4E7F0] bg-[#F7F8FC] px-4 py-3.5">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">
                        Example question
                      </p>
                      <p className="mt-1.5 text-[13px] font-medium leading-6 text-[#0F1B3D]">
                        “{current.question}”
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6B4FE0]/20 bg-[#F5F2FF] px-2.5 py-1 text-[9px] font-semibold text-[#5638C4]">
                        Frame · {current.frame}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E7F0] bg-white px-2.5 py-1 text-[9px] font-semibold text-[#6B7694]">
                        <MicOff aria-hidden="true" className="h-2.5 w-2.5" /> Capture off by default
                      </span>
                    </div>

                    <div className="mt-4 flex items-start gap-2.5 rounded-[10px] border border-[#E4E7F0] bg-[#FBFAFF] px-3.5 py-3">
                      <ShieldCheck aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B4FE0]" />
                      <p className="text-[10px] leading-4 text-[#6B7694]">{current.guard}</p>
                    </div>
                  </div>

                  <div className="p-5 min-[700px]:p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                      How the moment unfolds
                    </p>
                    <ol className="mt-4 grid gap-2 min-[600px]:grid-cols-2">
                      {current.moments.map((moment, index) => (
                        <li
                          key={moment.title}
                          className="relative rounded-[11px] border border-[#E4E7F0] bg-white p-3.5"
                        >
                          <div className="flex items-center gap-2">
                            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#F5F2FF] text-[8px] font-bold text-[#5638C4]">
                              {index + 1}
                            </span>
                            <p className="text-[11px] font-semibold text-[#0F1B3D]">{moment.title}</p>
                          </div>
                          <p className="mt-1.5 text-[10px] leading-5 text-[#3B4766]">{moment.body}</p>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-4 flex flex-col gap-2 rounded-[10px] border border-[#E4E7F0] bg-white px-3.5 py-3 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-between">
                      <p className="text-[10px] leading-4 text-[#6B7694]">
                        The frame is a prompt for your thinking — not a script you have to follow.
                      </p>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[9px] font-semibold text-[#5638C4]">
                        You stay the author <ArrowRight aria-hidden="true" className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2 border-t border-[#E4E7F0] bg-white px-4 py-3 min-[700px]:px-5">
              <Check aria-hidden="true" className="h-3 w-3 text-[#1F8A5B]" />
              <p className="text-[10px] text-[#6B7694]">
                Scenario illustrations only. Supported rounds and modes depend on your Desktop release
                and configuration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

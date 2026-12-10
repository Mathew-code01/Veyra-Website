'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Braces,
  Check,
  Compass,
  FileText,
  MessageSquare,
  Network,
  ScanText,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const QUESTIONS = [
  {
    id: 'behavioural',
    category: 'Behavioural',
    icon: MessageSquare,
    question: 'Tell me about a time you resolved a conflict within a team.',
    intent: 'Look for evidence that you can disagree productively and still move a decision forward.',
    constraints: ['Past example', 'Real conflict', 'Your specific action', 'Verifiable result'],
    mode: 'Behavioural · STAR',
    evidence: ['CV · role and timeframe', 'Project with cross-team disagreement', 'Outcome you can verify'],
    avoid: 'A generic “we all communicated better” answer with no decision or result.',
  },
  {
    id: 'technical',
    category: 'System design',
    icon: Network,
    question: 'How would you design a rate limiter for a public API?',
    intent: 'Test whether you can turn an open problem into assumptions, components and trade-offs.',
    constraints: ['Scale assumptions', 'Storage choice', 'Failure modes', 'Client experience'],
    mode: 'System design',
    evidence: ['A system you have actually operated', 'The metric you watched', 'The trade-off you chose'],
    avoid: 'Naming an algorithm without stating the assumptions it depends on.',
  },
  {
    id: 'case',
    category: 'Business & case',
    icon: BarChart3,
    question: 'Our activation dropped 15% last quarter. What would you investigate?',
    intent: 'See a hypothesis-driven diagnosis, not a list of every metric you know.',
    constraints: ['Segment the drop', 'Form a hypothesis', 'Prioritise the check', 'Recommend an action'],
    mode: 'Case study',
    evidence: ['A prior diagnosis you ran', 'The data you used', 'What changed after your recommendation'],
    avoid: 'Jumping to a solution before narrowing where the drop actually happened.',
  },
  {
    id: 'coding',
    category: 'Coding',
    icon: Braces,
    question: 'Find the longest substring without repeating characters.',
    intent: 'Observe how you reason about constraints, complexity and edge cases before you code.',
    constraints: ['Clarify input', 'State the approach', 'Complexity', 'Edge cases'],
    mode: 'Coding',
    evidence: ['Your own project context', 'A similar problem you solved', 'How you tested it'],
    avoid: 'Writing code silently and only explaining it after it runs.',
  },
] as const;

export function UnderstandingInterview() {
  const [active, setActive] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());
  const current = QUESTIONS[active] ?? QUESTIONS[0]!;

  return (
    <section id="understanding" className="scroll-mt-24 border-t border-[#EEF0F6] bg-white py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>02 / Understanding the interview</ChapterLabel>
            <h2 className="mt-4 max-w-[720px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              Before it answers, VEYRA reads the room.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            A question is more than its words. The intent, the constraints and the mode change what a
            good answer looks like. This interpretation is shown to you — not hidden inside a model.
          </p>
        </div>

        <div className="mt-9 grid gap-4 min-[980px]:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div className="rounded-[16px] border border-[#E4E7F0] bg-[#F7F8FC] p-3 min-[700px]:p-4">
            <div className="flex items-center justify-between gap-3 px-1 pb-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                Example questions
              </span>
              <span className="text-[10px] font-semibold tabular-nums text-[#9AA1B8]">
                {String(active + 1).padStart(2, '0')} / {String(QUESTIONS.length).padStart(2, '0')}
              </span>
            </div>

            <div className="space-y-1.5" role="group" aria-label="Choose an example interview question">
              {QUESTIONS.map(({ id, category, icon: Icon, question }, index) => {
                const selected = index === active;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(index)}
                    className={[
                      'flex w-full items-start gap-3 rounded-[10px] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2',
                      selected
                        ? 'border-[#6B4FE0]/35 bg-white shadow-[0_8px_22px_rgba(15,27,61,0.06)]'
                        : 'border-transparent hover:border-[#E4E7F0] hover:bg-white/70',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border',
                        selected
                          ? 'border-[#6B4FE0]/25 bg-[#F5F2FF] text-[#6B4FE0]'
                          : 'border-[#E4E7F0] bg-white text-[#6B7694]',
                      ].join(' ')}
                    >
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9AA1B8]">
                        {category}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-medium leading-5 text-[#3B4766]">
                        {question}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-start gap-2 rounded-[10px] border border-[#E4E7F0] bg-white px-3 py-2.5">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B4FE0]" />
              <p className="text-[9px] leading-4 text-[#6B7694]">
                Example questions only. Selecting one does not start a session or send anything.
              </p>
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
                  Question interpretation · illustrative
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6B4FE0]/20 bg-[#F5F2FF] px-2.5 py-1 text-[9px] font-semibold text-[#5638C4]">
                <ScanText aria-hidden="true" className="h-3 w-3" /> Shown before use
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="p-4 min-[700px]:p-5"
              >
                <div className="rounded-[12px] border border-[#E4E7F0] bg-[#F7F8FC] px-4 py-3.5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">
                    Interviewer question
                  </p>
                  <p className="mt-1.5 text-[15px] font-semibold leading-6 text-[#0F1B3D]">
                    “{current.question}”
                  </p>
                </div>

                <div className="mt-3 grid gap-3 min-[600px]:grid-cols-2">
                  <div className="rounded-[10px] border border-[#6B4FE0]/20 bg-[#F5F2FF] p-3.5">
                    <div className="flex items-center gap-2">
                      <Compass aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                      <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#5638C4]">
                        What is really being asked
                      </p>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-5 text-[#3B4766]">{current.intent}</p>
                  </div>

                  <div className="rounded-[10px] border border-[#E4E7F0] bg-white p-3.5">
                    <div className="flex items-center gap-2">
                      <Target aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                      <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#6B7694]">
                        Constraints to respect
                      </p>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {current.constraints.map((constraint) => (
                        <span
                          key={constraint}
                          className="rounded-full border border-[#E4E7F0] bg-[#F7F8FC] px-2 py-0.5 text-[8px] font-medium text-[#3B4766]"
                        >
                          {constraint}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 min-[600px]:grid-cols-2">
                  <div className="rounded-[10px] border border-[#E4E7F0] bg-white p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                        <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#6B7694]">
                          Mode selected
                        </p>
                      </div>
                    </div>
                    <p className="mt-1.5 inline-flex rounded-full bg-[#F5F2FF] px-2.5 py-1 text-[10px] font-semibold text-[#5638C4]">
                      {current.mode}
                    </p>
                    <p className="mt-2 text-[9px] leading-4 text-[#6B7694]">
                      You can switch mode before or during a session where your build allows it.
                    </p>
                  </div>

                  <div className="rounded-[10px] border border-[#E4E7F0] bg-white p-3.5">
                    <div className="flex items-center gap-2">
                      <FileText aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                      <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#6B7694]">
                        Evidence it will look for
                      </p>
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {current.evidence.map((item) => (
                        <li key={item} className="flex items-start gap-1.5 text-[9px] leading-4 text-[#3B4766]">
                          <Check aria-hidden="true" className="mt-0.5 h-2.5 w-2.5 shrink-0 text-[#1F8A5B]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2.5 rounded-[10px] border border-[#B45309]/20 bg-[#FDF3E3] px-3.5 py-2.5">
                  <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]" />
                  <p className="text-[10px] leading-5 text-[#7A4A00]">
                    <span className="font-semibold">Common miss: </span>
                    {current.avoid}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col gap-2 border-t border-[#EEF0F6] bg-[#FBFAFF] px-4 py-3 min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between min-[700px]:px-5">
              <p className="text-[10px] leading-4 text-[#6B7694]">
                Interpretation is a reading aid, not a guarantee of what the interviewer wants.
              </p>
              <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold text-[#5638C4]">
                <ArrowRight aria-hidden="true" className="h-3 w-3" /> Next: the intelligence pipeline
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

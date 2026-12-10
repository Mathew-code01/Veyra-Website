'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Check,
  FileText,
  Monitor,
  PencilLine,
  ScanText,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const STAGES = [
  {
    id: 'context',
    label: 'Authorised context',
    detail:
      'You choose the screen region and the candidate documents VEYRA may use. Capture and context selection stay visible.',
  },
  {
    id: 'question',
    label: 'Question understood',
    detail:
      'The question is transcribed or typed, then broken into the intent and constraints that matter for the answer.',
  },
  {
    id: 'evidence',
    label: 'Your evidence',
    detail:
      'VEYRA looks for relevant, candidate-confirmed evidence in the documents you attached — not invented experience.',
  },
  {
    id: 'response',
    label: 'Draft response',
    detail:
      'A clearly labelled AI suggestion is prepared from the question and the evidence. It is not presented as your experience until you confirm it.',
  },
] as const;

function StageTab({
  stage,
  index,
  active,
  onSelect,
}: {
  stage: (typeof STAGES)[number];
  index: number;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={[
        'group flex min-w-0 items-center gap-2 rounded-full border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2',
        active
          ? 'border-[#6B4FE0]/35 bg-[#F5F2FF] text-[#0F1B3D]'
          : 'border-[#E4E7F0] bg-white text-[#6B7694] hover:border-[#C9BFF4] hover:text-[#0F1B3D]',
      ].join(' ')}
    >
      <span
        className={[
          'grid h-5 w-5 shrink-0 place-items-center rounded-full text-[9px] font-bold',
          active ? 'bg-[#6B4FE0] text-white' : 'bg-[#F1F3F8] text-[#6B7694]',
        ].join(' ')}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="truncate text-[11px] font-semibold">{stage.label}</span>
    </button>
  );
}

function FlowArrow({ index, active }: { index: number; active: number }) {
  return (
    <div
      aria-hidden="true"
      className={[
        'pointer-events-none absolute top-1/2 z-10 hidden -translate-y-1/2 min-[980px]:grid',
        'h-7 w-7 place-items-center rounded-full border bg-white shadow-sm',
        index === active ? 'border-[#6B4FE0]/40 text-[#6B4FE0]' : 'border-[#E4E7F0] text-[#9AA1B8]',
      ].join(' ')}
      style={{ left: `calc(${((index + 1) / 4) * 100}% - 14px)` }}
    >
      <ArrowRight className="h-3.5 w-3.5" />
    </div>
  );
}

export function ContextIntelligenceSection() {
  const [active, setActive] = useState(0);

  const cardBase =
    'relative flex h-full flex-col rounded-[14px] border bg-white p-4 transition-all duration-200';

  return (
    <section id="context" className="scroll-mt-24 border-t border-[#EEF0F6] bg-[#F7F8FC] py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>02 / Context intelligence</ChapterLabel>
            <h2 className="mt-4 max-w-[720px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              Context is not a prompt. It is a chain you can inspect.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            VEYRA separates what it was allowed to see, what it understood, which evidence it used,
            and what it drafted. Every link stays visible, so you can judge the answer instead of
            trusting it.
          </p>
        </div>

        <div className="mt-8">
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Inspect a stage of the context workflow">
            {STAGES.map((stage, index) => (
              <StageTab
                key={stage.id}
                stage={stage}
                index={index}
                active={index === active}
                onSelect={() => setActive(index)}
              />
            ))}
          </div>

          <div className="relative mt-3 overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-white shadow-[0_20px_60px_rgba(15,27,61,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF0F6] px-4 py-3 min-[700px]:px-5">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#E4E7F0]" />
                  <span className="h-2 w-2 rounded-full bg-[#E4E7F0]" />
                  <span className="h-2 w-2 rounded-full bg-[#E4E7F0]" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                  Session understanding · illustrative
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E7F0] bg-[#F7F8FC] px-2.5 py-1 text-[9px] font-semibold text-[#6B7694]">
                <ShieldCheck aria-hidden="true" className="h-3 w-3 text-[#6B4FE0]" />
                You approve the context
              </span>
            </div>

            <div className="relative grid gap-3 p-4 min-[700px]:p-5 min-[980px]:grid-cols-4 min-[980px]:gap-5">
              {STAGES.slice(0, -1).map((stage, index) => (
                <FlowArrow key={`arrow-${stage.id}`} index={index} active={active} />
              ))}

              <div
                className={[
                  cardBase,
                  active === 0 ? 'border-[#6B4FE0]/45 shadow-[0_10px_26px_rgba(107,79,224,0.10)]' : 'border-[#E4E7F0]',
                ].join(' ')}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-[0.16em] text-[#9AA1B8]">01 / INPUT</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F5EE] px-2 py-0.5 text-[8px] font-semibold text-[#1F8A5B]">
                    <Check aria-hidden="true" className="h-2.5 w-2.5" /> Permitted
                  </span>
                </div>
                <h3 className="mt-2.5 text-[13px] font-semibold text-[#0F1B3D]">Authorised context</h3>

                <div className="mt-3 overflow-hidden rounded-lg border border-[#E4E7F0] bg-[#F7F8FC]">
                  <div className="flex items-center gap-1.5 border-b border-[#E4E7F0] bg-white px-2 py-1.5">
                    <Monitor aria-hidden="true" className="h-3 w-3 text-[#6B4FE0]" />
                    <span className="text-[8px] font-semibold text-[#3B4766]">Interview window</span>
                    <span className="flex-1" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1F8A5B]" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5 p-2">
                    <span className="block h-2 w-full rounded-full bg-[#E1E5EE]" />
                    <span className="block h-2 w-4/5 rounded-full bg-[#E1E5EE]" />
                    <span className="mt-2 block h-8 rounded border border-[#6B4FE0]/30 bg-[#F5F2FF]" />
                  </div>
                </div>

                <div className="mt-2.5 space-y-1.5">
                  {['CV · confirmed', 'STAR stories · 3 selected', 'Role notes · attached'].map((item) => (
                    <div key={item} className="flex items-center gap-1.5 text-[9px] font-medium text-[#3B4766]">
                      <FileText aria-hidden="true" className="h-2.5 w-2.5 text-[#6B4FE0]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={[
                  cardBase,
                  active === 1 ? 'border-[#6B4FE0]/45 shadow-[0_10px_26px_rgba(107,79,224,0.10)]' : 'border-[#E4E7F0]',
                ].join(' ')}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-[0.16em] text-[#9AA1B8]">02 / UNDERSTAND</span>
                  <ScanText aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                </div>
                <h3 className="mt-2.5 text-[13px] font-semibold text-[#0F1B3D]">Question understood</h3>
                <div className="mt-3 rounded-lg border border-[#D6CBFF] bg-[#F5F2FF] px-2.5 py-2.5">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-[#5638C4]">Detected question</p>
                  <p className="mt-1 text-[10px] font-medium leading-4 text-[#0F1B3D]">
                    “Tell me about a time you resolved a conflict within a team.”
                  </p>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {['Behavioural', 'Conflict', 'STAR', 'Result'].map((tag) => (
                    <span key={tag} className="rounded-full border border-[#E4E7F0] bg-white px-2 py-0.5 text-[8px] font-medium text-[#3B4766]">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-auto pt-2.5 text-[9px] leading-4 text-[#6B7694]">
                  Transcribed from the session, or typed manually when capture is off.
                </p>
              </div>

              <div
                className={[
                  cardBase,
                  active === 2 ? 'border-[#6B4FE0]/45 shadow-[0_10px_26px_rgba(107,79,224,0.10)]' : 'border-[#E4E7F0]',
                ].join(' ')}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-[0.16em] text-[#9AA1B8]">03 / RETRIEVE</span>
                  <span className="rounded-full bg-[#E6F5EE] px-2 py-0.5 text-[8px] font-semibold text-[#1F8A5B]">Confirmed</span>
                </div>
                <h3 className="mt-2.5 text-[13px] font-semibold text-[#0F1B3D]">Your evidence</h3>
                <div className="mt-3 space-y-1.5">
                  {[
                    { title: 'Project Atlas', meta: 'Release conflict · 2024', score: 'Strong match' },
                    { title: 'STAR story', meta: 'Cross-team disagreement', score: 'Relevant' },
                  ].map((item) => (
                    <div key={item.title} className="rounded-lg border border-[#E4E7F0] bg-white px-2 py-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[9px] font-semibold text-[#0F1B3D]">{item.title}</span>
                        <span className="rounded-full bg-[#F5F2FF] px-1.5 py-0.5 text-[7px] font-semibold text-[#5638C4]">{item.score}</span>
                      </div>
                      <p className="mt-0.5 text-[8px] text-[#6B7694]">{item.meta}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-auto pt-2.5 text-[9px] leading-4 text-[#6B7694]">
                  Evidence is candidate-provided. VEYRA does not invent experience you did not add.
                </p>
              </div>

              <div
                className={[
                  cardBase,
                  active === 3 ? 'border-[#6B4FE0]/45 shadow-[0_10px_26px_rgba(107,79,224,0.10)]' : 'border-[#E4E7F0]',
                ].join(' ')}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-[0.16em] text-[#9AA1B8]">04 / DRAFT</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F2FF] px-2 py-0.5 text-[8px] font-semibold text-[#5638C4]">
                    <Sparkles aria-hidden="true" className="h-2.5 w-2.5" /> AI
                  </span>
                </div>
                <h3 className="mt-2.5 text-[13px] font-semibold text-[#0F1B3D]">Draft response</h3>
                <div className="mt-3 rounded-lg border border-[#D6CBFF] bg-[#F5F2FF] px-2.5 py-2.5">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-[#5638C4]">
                    Suggestion · not your experience
                  </p>
                  <p className="mt-1 text-[9px] leading-4 text-[#0F1B3D]">
                    Open with the disagreement, name the data you compared, describe the decision you
                    facilitated, then give the verifiable result.
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    <span className="rounded-full bg-white px-1.5 py-0.5 text-[7px] font-medium text-[#3B4766]">Atlas</span>
                    <span className="rounded-full bg-white px-1.5 py-0.5 text-[7px] font-medium text-[#3B4766]">STAR</span>
                  </div>
                </div>
                <p className="mt-auto pt-2.5 text-[9px] leading-4 text-[#6B7694]">
                  Grounded in the evidence beside it — not a claim that the answer is verified.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#EEF0F6] bg-[#FBFAFF] px-4 py-3.5 min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between min-[700px]:px-5">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#F5F2FF] text-[#6B4FE0]">
                  <PencilLine aria-hidden="true" className="h-3 w-3" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold text-[#0F1B3D]">You decide what leaves this panel</p>
                  <p className="mt-0.5 text-[10px] leading-4 text-[#6B7694]">
                    Keep, edit or dismiss a suggestion. Nothing is sent to an interviewer by VEYRA.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="rounded-md border border-[#E4E7F0] bg-white px-2.5 py-1.5 text-[9px] font-semibold text-[#3B4766]">
                  <Check className="mr-1 inline h-2.5 w-2.5 text-[#1F8A5B]" /> Keep
                </span>
                <span className="rounded-md border border-[#E4E7F0] bg-white px-2.5 py-1.5 text-[9px] font-semibold text-[#3B4766]">
                  Edit
                </span>
                <span className="rounded-md border border-[#E4E7F0] bg-white px-2.5 py-1.5 text-[9px] font-semibold text-[#6B7694]">
                  <X className="mr-1 inline h-2.5 w-2.5" /> Dismiss
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2.5 rounded-[12px] border border-[#E4E7F0] bg-white px-4 py-3">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#F5F2FF] text-[#6B4FE0]">
              <span className="text-[9px] font-bold">{String(active + 1).padStart(2, '0')}</span>
            </span>
            <p className="text-[12px] leading-5 text-[#3B4766]">
              <span className="font-semibold text-[#0F1B3D]">{STAGES[active]!.label}. </span>
              {STAGES[active]!.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

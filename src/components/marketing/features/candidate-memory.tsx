'use client';

import { useState } from 'react';
import { Check, FileText, FolderKanban, Quote, ShieldCheck, Sparkles, Star, Target } from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const SOURCES = [
  {
    id: 'cv',
    label: 'CV & experience',
    meta: '2 roles · 1 education record',
    icon: FileText,
    sentence: 0,
    detail: 'Confirms the role, company and timeframe referenced in the answer.',
  },
  {
    id: 'project',
    label: 'Project Atlas',
    meta: 'Release conflict · 2024',
    icon: FolderKanban,
    sentence: 1,
    detail: 'Supplies the specific situation and the action you took.',
  },
  {
    id: 'star',
    label: 'STAR story',
    meta: 'Cross-team disagreement',
    icon: Star,
    sentence: 2,
    detail: 'Supplies the result you can verify, in your own words.',
  },
  {
    id: 'role',
    label: 'Target role notes',
    meta: 'Senior product engineer',
    icon: Target,
    sentence: null,
    detail: 'Shapes emphasis and vocabulary — it does not add facts to the answer.',
  },
] as const;

const SENTENCES = [
  { sourceId: 'cv', text: 'At Atlas, two teams disagreed on the rollback plan during a release.' },
  { sourceId: 'project', text: 'I compared both options against the on-call data and wrote a one-page decision log.' },
  { sourceId: 'star', text: 'We shipped on time, and the log became the default for later releases.' },
] as const;

export function CandidateMemorySection() {
  const [selected, setSelected] = useState<string>('project');
  const activeSource = SOURCES.find((source) => source.id === selected) ?? SOURCES[0]!;

  return (
    <section id="memory" className="scroll-mt-24 border-t border-[#EEF0F6] bg-[#F7F8FC] py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>05 / Candidate memory</ChapterLabel>
            <h2 className="mt-4 max-w-[720px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              Your experience is the source, not the style.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            VEYRA is designed to ground suggestions in the CV, projects and stories you add. You can
            trace which part of your context shaped a sentence — and which part did not.
          </p>
        </div>

        <div className="mt-9 grid gap-4 min-[980px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="rounded-[16px] border border-[#E4E7F0] bg-white p-5 min-[700px]:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9AA1B8]">Your context library</p>
                <h3 className="mt-1 text-[17px] font-bold text-[#0F1B3D]">Select a source</h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F5EE] px-2.5 py-1 text-[9px] font-semibold text-[#1F8A5B]">
                <ShieldCheck aria-hidden="true" className="h-3 w-3" /> Candidate-owned
              </span>
            </div>

            <div className="mt-4 space-y-2">
              {SOURCES.map(({ id, label, meta, icon: Icon }) => {
                const active = id === selected;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelected(id)}
                    aria-pressed={active}
                    className={[
                      'flex w-full items-center gap-3 rounded-[10px] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2',
                      active
                        ? 'border-[#6B4FE0]/40 bg-[#F5F2FF]'
                        : 'border-[#E4E7F0] bg-white hover:border-[#C9BFF4] hover:bg-[#FBFAFF]',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'grid h-8 w-8 shrink-0 place-items-center rounded-lg border',
                        active ? 'border-[#6B4FE0]/25 bg-white text-[#6B4FE0]' : 'border-[#E4E7F0] bg-[#F7F8FC] text-[#6B7694]',
                      ].join(' ')}
                    >
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12px] font-semibold text-[#0F1B3D]">{label}</span>
                      <span className="mt-0.5 block text-[10px] text-[#6B7694]">{meta}</span>
                    </span>
                    {active && <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#6B4FE0]" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-[10px] border border-[#E4E7F0] bg-[#F7F8FC] px-3.5 py-3">
              <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">Why this matters</p>
              <p className="mt-1 text-[11px] leading-5 text-[#3B4766]">{activeSource.detail}</p>
            </div>

            <p className="mt-4 text-[10px] leading-4 text-[#6B7694]">
              Context is stored locally in Desktop where the release supports it. Review what is
              attached before a session; remove anything you do not want used.
            </p>
          </div>

          <div className="overflow-hidden rounded-[16px] border border-[#E4E7F0] bg-white shadow-[0_16px_44px_rgba(15,27,61,0.07)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF0F6] px-4 py-3 min-[700px]:px-5">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#E4E7F0]" />
                  <span className="h-2 w-2 rounded-full bg-[#E4E7F0]" />
                  <span className="h-2 w-2 rounded-full bg-[#E4E7F0]" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                  Grounded draft · illustrative
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6B4FE0]/20 bg-[#F5F2FF] px-2.5 py-1 text-[9px] font-semibold text-[#5638C4]">
                <Sparkles aria-hidden="true" className="h-3 w-3" /> AI suggestion
              </span>
            </div>

            <div className="p-4 min-[700px]:p-6">
              <div className="rounded-[10px] border border-[#E4E7F0] bg-[#F7F8FC] px-3.5 py-3">
                <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#6B7694]">Interviewer question</p>
                <p className="mt-1 text-[13px] font-medium leading-6 text-[#0F1B3D]">
                  “Tell me about a time you resolved a conflict within a team.”
                </p>
              </div>

              <div className="mt-3 rounded-[10px] border border-[#6B4FE0]/20 bg-[#FBFAFF] p-3.5">
                <div className="flex items-center gap-2">
                  <Quote aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#5638C4]">
                    Draft answer · not your experience
                  </p>
                </div>
                <div className="mt-2 space-y-1.5">
                  {SENTENCES.map((sentence, index) => {
                    const highlighted = sentence.sourceId === selected;
                    return (
                      <p
                        key={sentence.text}
                        className={[
                          'rounded-md px-1.5 py-1 text-[12px] leading-6 transition-colors',
                          highlighted
                            ? 'bg-[#F5F2FF] text-[#0F1B3D] ring-1 ring-inset ring-[#6B4FE0]/20'
                            : 'text-[#3B4766]',
                        ].join(' ')}
                      >
                        {sentence.text}
                        {highlighted && (
                          <span className="ml-1.5 inline-flex translate-y-[-1px] items-center gap-1 rounded-full bg-white px-1.5 py-0.5 align-middle text-[7px] font-semibold text-[#5638C4]">
                            <Check aria-hidden="true" className="h-2 w-2 text-[#1F8A5B]" />
                            {SOURCES.find((source) => source.id === sentence.sourceId)?.label}
                          </span>
                        )}
                        <span className="ml-1 text-[8px] font-semibold text-[#9AA1B8]">[{index + 1}]</span>
                      </p>
                    );
                  })}
                </div>
                <p className="mt-2.5 border-t border-[#E4E7F0] pt-2 text-[9px] leading-4 text-[#6B7694]">
                  Example content · not candidate data. Select a source on the left to trace it into the draft.
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9AA1B8]">Evidence map</span>
                {SOURCES.filter((source) => source.sentence !== null).map((source) => (
                  <button
                    key={source.id}
                    type="button"
                    onClick={() => setSelected(source.id)}
                    aria-pressed={source.id === selected}
                    className={[
                      'rounded-full border px-2 py-0.5 text-[8px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]',
                      source.id === selected
                        ? 'border-[#6B4FE0]/30 bg-[#F5F2FF] text-[#5638C4]'
                        : 'border-[#E4E7F0] bg-white text-[#6B7694] hover:text-[#5638C4]',
                    ].join(' ')}
                  >
                    {source.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-0 border-y border-[#E4E7F0] min-[820px]:grid-cols-3">
          {[
            { title: 'Does not invent experience', body: 'If the context does not contain a fact, VEYRA should not present one as yours.' },
            { title: 'Does not merge silently', body: 'Each grounded sentence can be traced back to the source that supports it.' },
            { title: 'Does not confirm for you', body: 'A suggestion stays labelled until you decide to keep, edit or dismiss it.' },
          ].map((item, index) => (
            <div
              key={item.title}
              className={[
                'px-1 py-6 min-[820px]:px-6',
                index > 0 ? 'border-t border-[#E4E7F0] min-[820px]:border-l min-[820px]:border-t-0' : '',
              ].join(' ')}
            >
              <p className="text-[10px] font-semibold tracking-[0.16em] text-[#9AA1B8]">0{index + 1}</p>
              <h3 className="mt-2 text-[14px] font-semibold text-[#0F1B3D]">{item.title}</h3>
              <p className="mt-1.5 text-[12px] leading-5 text-[#3B4766]">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

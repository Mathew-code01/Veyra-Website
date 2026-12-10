import {
  BarChart3,
  BrainCircuit,
  Code2,
  MessageSquare,
  Network,
  PenLine,
  PenTool,
} from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

function ModeHeader({
  icon: Icon,
  label,
  title,
  tone = 'light',
}: {
  icon: typeof MessageSquare;
  label: string;
  title: string;
  tone?: 'light' | 'dark' | 'soft';
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <span
          className={[
            'text-[9px] font-semibold uppercase tracking-[0.16em]',
            tone === 'dark' ? 'text-[#B9A9FF]' : tone === 'soft' ? 'text-[#5638C4]' : 'text-[#6B4FE0]',
          ].join(' ')}
        >
          {label}
        </span>
        <h3
          className={[
            'mt-1.5 text-[18px] font-bold leading-tight tracking-tight',
            tone === 'dark' ? 'text-white' : 'text-[#0F1B3D]',
          ].join(' ')}
        >
          {title}
        </h3>
      </div>
      <span
        className={[
          'grid h-8 w-8 shrink-0 place-items-center rounded-lg border',
          tone === 'dark'
            ? 'border-white/10 bg-white/5 text-[#D6CBFF]'
            : tone === 'soft'
              ? 'border-[#6B4FE0]/20 bg-white/70 text-[#6B4FE0]'
              : 'border-[#E4E7F0] bg-[#F7F8FC] text-[#6B4FE0]',
        ].join(' ')}
      >
        <Icon aria-hidden="true" className="h-4 w-4" />
      </span>
    </div>
  );
}

function BehaviouralVisual() {
  const beats = [
    { label: 'Situation', text: 'Release slipping; two teams disagreed on rollback.' },
    { label: 'Task', text: 'Get to one safe plan without hiding the risk.' },
    { label: 'Action', text: 'Compared options with on-call data; wrote the decision log.' },
    { label: 'Result', text: 'Shipped on time; the log became the default.' },
  ];

  return (
    <div className="mt-5 space-y-2">
      {beats.map((beat, index) => (
        <div key={beat.label} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[#6B4FE0]/25 bg-[#F5F2FF] text-[8px] font-bold text-[#5638C4]">
              {index + 1}
            </span>
            {index < beats.length - 1 && <span className="mt-1 h-full w-px flex-1 bg-[#E4E7F0]" />}
          </div>
          <div className="min-w-0 pb-1">
            <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#6B7694]">{beat.label}</p>
            <p className="mt-0.5 text-[10px] leading-4 text-[#3B4766]">{beat.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function CodingVisual() {
  const code = [
    ['def', ' longest_unique_window(items):'],
    ['  seen', ' = {}'],
    ['  left', ' = 0'],
    ['  best', ' = 0'],
    ['  for', ' right, val in enumerate(items):'],
    ['    if', ' val in seen and seen[val] >= left:'],
    ['      left', ' = seen[val] + 1'],
    ['    seen', '[val] = right'],
    ['    best', ' = max(best, right - left + 1)'],
    ['  return', ' best'],
  ];

  return (
    <div className="mt-4 overflow-hidden rounded-[10px] border border-white/10 bg-[#0B1020]">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
        <span className="text-[8px] font-semibold text-[#C7BFFF]">solution.py</span>
        <span className="text-[8px] text-slate-500">Python 3.12</span>
      </div>
      <div className="p-3 font-mono text-[8px] leading-[1.75] min-[700px]:text-[9px]">
        {code.map(([keyword, rest], index) => (
          <div key={index} className="flex gap-2.5">
            <span className="w-3 shrink-0 text-right text-slate-600">{index + 1}</span>
            <span className="text-[#C792EA]">{keyword}</span>
            <span className="text-[#A6ACCD]">{rest}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 px-3 py-2">
        <span className="rounded-full bg-[#6B4FE0]/20 px-2 py-0.5 text-[8px] font-semibold text-[#D6CBFF]">O(n) time</span>
        <span className="rounded-full bg-[#6B4FE0]/20 px-2 py-0.5 text-[8px] font-semibold text-[#D6CBFF]">O(k) space</span>
        <span className="rounded-full border border-white/10 px-2 py-0.5 text-[8px] text-slate-400">edge cases</span>
      </div>
    </div>
  );
}

function SystemDesignVisual() {
  const nodes = [
    { label: 'Client', left: '4%', top: '12%' },
    { label: 'API', left: '39%', top: '12%' },
    { label: 'Queue', left: '72%', top: '12%' },
    { label: 'Cache', left: '20%', top: '66%' },
    { label: 'Primary DB', left: '56%', top: '66%' },
  ];

  return (
    <div className="relative mt-4 h-[164px] overflow-hidden rounded-[10px] border border-[#E4E7F0] bg-[#F7F8FC]">
      <svg aria-hidden="true" viewBox="0 0 320 164" fill="none" className="absolute inset-0 h-full w-full">
        <path d="M60 42 H124" stroke="#C9BFF4" strokeWidth="1.4" />
        <path d="M166 42 H226" stroke="#C9BFF4" strokeWidth="1.4" />
        <path d="M144 56 V104 H102" stroke="#C9BFF4" strokeWidth="1.4" />
        <path d="M144 56 V104 H218" stroke="#C9BFF4" strokeWidth="1.4" />
        <circle cx="60" cy="42" r="2.4" fill="#6B4FE0" />
        <circle cx="166" cy="42" r="2.4" fill="#6B4FE0" />
        <circle cx="226" cy="42" r="2.4" fill="#6B4FE0" />
      </svg>
      {nodes.map((node) => (
        <span
          key={node.label}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-md border border-[#E4E7F0] bg-white px-2.5 py-1.5 text-[8px] font-semibold text-[#3B4766] shadow-sm"
          style={{ left: node.left, top: node.top }}
        >
          {node.label}
        </span>
      ))}
      <span className="absolute bottom-2 left-3 text-[8px] font-medium text-[#9AA1B8]">Illustrative architecture · not a prescription</span>
    </div>
  );
}

function BusinessVisual() {
  const metrics = [
    { label: 'Activation', value: '38%', note: 'first-session completion' },
    { label: 'Retention', value: '24%', note: 'week-4 return' },
    { label: 'Referral', value: '11%', note: 'invited teammate' },
  ];

  return (
    <div className="mt-4 space-y-2">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex items-center gap-3 rounded-lg border border-[#6B4FE0]/15 bg-white/75 px-3 py-2">
          <span className="w-14 text-[9px] font-semibold text-[#3B4766]">{metric.label}</span>
          <span className="text-[15px] font-bold tabular-nums text-[#0F1B3D]">{metric.value}</span>
          <span className="text-[8px] text-[#6B7694]">{metric.note}</span>
        </div>
      ))}
      <p className="pt-1 text-[9px] leading-4 text-[#6B7694]">Example framework: situation → options → recommendation → risk.</p>
    </div>
  );
}

function CommunicationVisual() {
  return (
    <div className="mt-4 space-y-2">
      <div className="rounded-lg border border-[#E4E7F0] bg-white p-2.5">
        <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-[#9AA1B8]">Before</p>
        <p className="mt-1 text-[9px] leading-4 text-[#6B7694]">
          “I think there were maybe several things that could have possibly contributed to the delay, and we tried to look at some of them…”
        </p>
      </div>
      <div className="rounded-lg border border-[#1F8A5B]/25 bg-[#E6F5EE] p-2.5">
        <div className="flex items-center justify-between">
          <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-[#1F8A5B]">After</p>
          <span className="rounded-full bg-white px-1.5 py-0.5 text-[7px] font-semibold text-[#1F8A5B]">Clearer</span>
        </div>
        <p className="mt-1 text-[9px] leading-4 text-[#0F1B3D]">
          “The release slipped because two teams used different rollback criteria. I compared both against the on-call data and wrote one decision log.”
        </p>
      </div>
    </div>
  );
}

function DesignVisual() {
  return (
    <div className="mt-4 grid grid-cols-2 gap-2">
      <div className="relative overflow-hidden rounded-lg border border-[#E4E7F0] bg-[#F7F8FC] p-2">
        <span className="block h-2 w-2/3 rounded-full bg-[#DDE1EA]" />
        <span className="mt-2 block h-14 rounded bg-[linear-gradient(135deg,#E9E4FF,#F6F3FF)]" />
        <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-[#DDE1EA]" />
        <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#6B4FE0] bg-white" aria-hidden="true" />
      </div>
      <div className="relative overflow-hidden rounded-lg border border-[#E4E7F0] bg-white p-2">
        <span className="block h-2 w-1/2 rounded-full bg-[#DDE1EA]" />
        <div className="mt-2 grid grid-cols-2 gap-1">
          <span className="h-8 rounded bg-[#F1F3F8]" />
          <span className="h-8 rounded bg-[#F1F3F8]" />
        </div>
        <span className="mt-1.5 block h-1.5 w-2/3 rounded-full bg-[#DDE1EA]" />
        <span className="absolute bottom-1.5 right-1.5 rounded bg-[#F5F2FF] px-1.5 py-0.5 text-[7px] font-semibold text-[#5638C4]">story</span>
      </div>
      <p className="col-span-2 text-[9px] leading-4 text-[#6B7694]">
        Critique framing: intent, trade-off, evidence, and what you would change next.
      </p>
    </div>
  );
}

function TechnicalVisual() {
  return (
    <div className="mt-4 space-y-1.5">
      {[
        { label: 'Clarify constraints', status: 'done' },
        { label: 'State the approach', status: 'done' },
        { label: 'Compare trade-offs', status: 'active' },
        { label: 'Name failure modes', status: 'pending' },
      ].map((item) => (
        <div key={item.label} className="flex items-center gap-2 rounded-md border border-[#E4E7F0] bg-white px-2.5 py-1.5">
          <span
            className={[
              'h-2 w-2 rounded-full',
              item.status === 'done' ? 'bg-[#1F8A5B]' : item.status === 'active' ? 'bg-[#6B4FE0]' : 'bg-[#CBD5E1]',
            ].join(' ')}
            aria-hidden="true"
          />
          <span className="text-[9px] font-medium text-[#3B4766]">{item.label}</span>
          <span className="ml-auto text-[7px] font-semibold uppercase tracking-[0.08em] text-[#9AA1B8]">{item.status}</span>
        </div>
      ))}
    </div>
  );
}

export function InterviewModesSection() {
  return (
    <section id="modes" className="scroll-mt-24 border-t border-[#EEF0F6] bg-white py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>04 / Interview intelligence modes</ChapterLabel>
            <h2 className="mt-4 max-w-[760px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              Different interviews ask different things of you.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            A behavioural round rewards structure. A coding round rewards reasoning under
            constraints. VEYRA is designed to frame assistance around the mode you choose, not one
            generic answer shape.
          </p>
        </div>

        <div className="mt-9 grid gap-4 min-[760px]:grid-cols-2 min-[1000px]:grid-cols-12">
          <article className="flex flex-col rounded-[16px] border border-[#E4E7F0] bg-white p-5 min-[1000px]:col-span-5">
            <ModeHeader icon={MessageSquare} label="Behavioural" title="Structured stories, not rambling" />
            <p className="mt-2 text-[11px] leading-5 text-[#6B7694]">
              Keep Situation, Task, Action and Result distinct, with your confirmed evidence attached.
            </p>
            <BehaviouralVisual />
            <div className="mt-auto pt-4">
              <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#9AA1B8]">
                Follow-ups to expect
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {['What would you change?', 'How did they react?', 'What was the result?'].map((followUp) => (
                  <span
                    key={followUp}
                    className="rounded-full border border-[#E4E7F0] bg-[#F7F8FC] px-2 py-0.5 text-[8px] font-medium text-[#3B4766]"
                  >
                    {followUp}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-[16px] border border-[#1F2436] bg-[#0E1220] p-5 min-[1000px]:col-span-7">
            <ModeHeader icon={Code2} label="Coding" title="Reason through the solution" tone="dark" />
            <p className="mt-2 text-[11px] leading-5 text-slate-400">
              Break down the prompt, discuss complexity and edge cases, and keep your own project
              context separate from the generated approach.
            </p>
            <CodingVisual />
          </article>

          <article className="rounded-[16px] border border-[#E4E7F0] bg-[#F7F8FC] p-5 min-[1000px]:col-span-7">
            <ModeHeader icon={Network} label="System design" title="Trade-offs you can defend" />
            <p className="mt-2 text-[11px] leading-5 text-[#6B7694]">
              Move from requirements to components, then name the bottleneck, the failure mode and the
              trade-off you chose.
            </p>
            <SystemDesignVisual />
          </article>

          <article className="rounded-[16px] border border-[#6B4FE0]/20 bg-[#F5F2FF] p-5 min-[1000px]:col-span-5">
            <ModeHeader icon={BarChart3} label="Business & case" title="A recommendation, not a data dump" tone="soft" />
            <p className="mt-2 text-[11px] leading-5 text-[#5638C4]/80">
              Work through the situation, compare options and land on a recommendation with a clear risk.
            </p>
            <BusinessVisual />
          </article>

          <article className="rounded-[16px] border border-[#E4E7F0] bg-white p-5 min-[1000px]:col-span-4">
            <ModeHeader icon={PenLine} label="Communication & writing" title="Say the same thing, more clearly" />
            <p className="mt-2 text-[11px] leading-5 text-[#6B7694]">
              Tighten the answer without changing the facts. Clarity is the goal, not sounding rehearsed.
            </p>
            <CommunicationVisual />
          </article>

          <article className="rounded-[16px] border border-[#E4E7F0] bg-[#FBFAFF] p-5 min-[1000px]:col-span-4">
            <ModeHeader icon={PenTool} label="Design & portfolio" title="Frame the work behind the work" />
            <p className="mt-2 text-[11px] leading-5 text-[#6B7694]">
              Explain intent, constraints and iteration, with the artefacts you actually shipped.
            </p>
            <DesignVisual />
          </article>

          <article className="rounded-[16px] border border-[#E4E7F0] bg-white p-5 min-[1000px]:col-span-4">
            <ModeHeader icon={BrainCircuit} label="Technical reasoning" title="Show the thinking, not just the answer" />
            <p className="mt-2 text-[11px] leading-5 text-[#6B7694]">
              A quiet checklist for technical screens: clarify, approach, trade-offs, failure modes.
            </p>
            <TechnicalVisual />
          </article>

          <div className="flex flex-col justify-between gap-5 rounded-[16px] border border-[#E4E7F0] bg-[#0B1330] p-5 text-white min-[1000px]:col-span-12 min-[1000px]:flex-row min-[1000px]:items-center min-[1000px]:gap-8">
            <div className="min-[1000px]:max-w-[620px]">
              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#B9A9FF]">Mode availability</span>
              <h3 className="mt-2 text-[18px] font-bold leading-tight">Supported modes depend on your build.</h3>
              <p className="mt-2 text-[11px] leading-5 text-slate-400">
                VEYRA Desktop shows the modes and question types available for your release, account
                and configuration. The examples here describe intended framing, not a guarantee that
                every mode is enabled in every version.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 min-[1000px]:justify-end">
              {['Behavioural', 'Technical', 'Coding', 'System design', 'Case', 'Communication', 'Design'].map((mode) => (
                <span key={mode} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-medium text-slate-300">
                  {mode}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

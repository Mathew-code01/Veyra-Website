'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  AudioLines,
  Check,
  FileText,
  LockKeyhole,
  Mic,
  Monitor,
  ScanText,
  ShieldCheck,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const STAGES = [
  {
    id: 'permission',
    icon: ShieldCheck,
    kicker: 'You decide',
    title: 'Permission comes first',
    body: 'Microphone and screen capture are off by default. You choose the window or display, and the overlay keeps that choice visible for the whole session.',
    points: ['Off until you start', 'Window-level, not silent', 'Revocable at any time'],
  },
  {
    id: 'transcribe',
    icon: AudioLines,
    kicker: 'Speech to text',
    title: 'The conversation becomes readable',
    body: 'When voice is enabled, speech is transcribed into text you can see. If you prefer, type the question manually and keep the microphone off entirely.',
    points: ['Visible transcript', 'Manual input path', 'No hidden recording'],
  },
  {
    id: 'understand',
    icon: ScanText,
    kicker: 'Interpretation',
    title: 'Intent and constraints are separated',
    body: 'VEYRA reads the question for what it is testing — the intent, the constraints and the mode — rather than treating every prompt as the same request.',
    points: ['Mode-aware reading', 'Constraints surfaced', 'Shown before use'],
  },
  {
    id: 'retrieve',
    icon: UploadCloud,
    kicker: 'Your evidence',
    title: 'Only your confirmed context is retrieved',
    body: 'Relevant CV lines, projects and STAR stories are matched from the documents you attached. If the evidence is not there, it should not appear as yours.',
    points: ['Candidate-provided', 'Traceable sources', 'No invented experience'],
  },
  {
    id: 'draft',
    icon: Sparkles,
    kicker: 'Draft',
    title: 'A suggestion, clearly labelled',
    body: 'The draft is assembled from the question and the evidence, then marked as an AI suggestion. It is a starting point for your judgement, not a script to read.',
    points: ['Labelled AI output', 'Grounded in context', 'Editable before use'],
  },
  {
    id: 'display',
    icon: Monitor,
    kicker: 'On the overlay',
    title: 'Shown to you — and only you',
    body: 'The suggestion appears in the VEYRA overlay on your desktop. VEYRA does not send it to the interviewer, join the call, or type into an assessment for you.',
    points: ['Overlay, not injection', 'You decide what to say', 'Stop hides everything'],
  },
] as const;

export function IntelligencePipeline() {
  const reduceMotion = Boolean(useReducedMotion());
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.72', 'end 0.55'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });
  const lineScale = useTransform(smooth, [0, 1], [0, 1]);
  const glowY = useTransform(smooth, [0, 1], ['0%', '100%']);

  return (
    <section id="pipeline" className="relative scroll-mt-24 overflow-hidden bg-[#0B1330] py-16 text-white min-[900px]:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(185,169,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(185,169,255,0.07) 1px, transparent 1px)',
            backgroundSize: '68px 68px',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 20%, #000 5%, transparent 82%)',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 20%, #000 5%, transparent 82%)',
          }}
        />
        <div className="absolute left-1/2 top-[-240px] h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.26),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel light>03 / The intelligence pipeline</ChapterLabel>
            <h2 className="mt-4 max-w-[760px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-white min-[700px]:text-[44px]">
              Six stages between a question and a suggestion.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-slate-300 min-[900px]:col-span-5 min-[900px]:justify-self-end">
            Nothing jumps from microphone to answer. Each stage has a visible purpose and a control
            point, so you can see where your context enters — and where it stops.
          </p>
        </div>

        <div ref={trackRef} className="relative mt-10 grid gap-8 min-[980px]:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] min-[980px]:gap-14">
          <div className="min-[980px]:sticky min-[980px]:top-28 min-[980px]:self-start">
            <div className="rounded-[18px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Session pipeline
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7EE2B8]" aria-hidden="true" />
                  You are in control
                </span>
              </div>

              <div className="relative mt-5 pl-7">
                <div aria-hidden="true" className="absolute bottom-2 left-[9px] top-2 w-px bg-white/10" />
                <motion.div
                  aria-hidden="true"
                  className="absolute bottom-2 left-[9px] top-2 w-px origin-top bg-gradient-to-b from-[#B9A9FF] to-[#6B4FE0]"
                  style={{ scaleY: lineScale }}
                />
                <motion.span
                  aria-hidden="true"
                  className="absolute left-[3px] h-3.5 w-3.5 rounded-full bg-[#B9A9FF] shadow-[0_0_0_4px_rgba(185,169,255,0.18)]"
                  style={{ top: glowY }}
                />

                <ol className="space-y-3.5">
                  {STAGES.map((stage, index) => (
                    <li key={stage.id} className="relative flex items-start gap-2.5">
                      <span
                        className="absolute -left-7 mt-0.5 grid h-[19px] w-[19px] place-items-center rounded-full border border-white/15 bg-[#0B1330] text-[8px] font-bold text-slate-400"
                        aria-hidden="true"
                      >
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold text-slate-200">{stage.title}</p>
                        <p className="mt-0.5 text-[9px] uppercase tracking-[0.1em] text-slate-500">
                          {stage.kicker}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-[10px] border border-white/10 bg-[#0B1330]/60 px-3 py-2.5">
                <LockKeyhole aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B9A9FF]" />
                <p className="text-[9px] leading-4 text-slate-400">
                  Scroll to follow the pipeline. This illustration runs on this page only and processes
                  nothing.
                </p>
              </div>
            </div>
          </div>

          <ol className="space-y-3">
            {STAGES.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <motion.li
                  key={stage.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="relative overflow-hidden rounded-[14px] border border-white/10 bg-white/[0.04] p-4 min-[700px]:p-5">
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-2 text-[52px] font-bold leading-none tracking-tighter text-white/[0.04] min-[700px]:text-[64px]"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="relative flex flex-wrap items-center gap-2">
                      <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-[#B9A9FF]">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-slate-300">
                        {stage.kicker}
                      </span>
                    </div>

                    <h3 className="relative mt-3 text-[17px] font-bold tracking-tight text-white min-[700px]:text-[19px]">
                      {stage.title}
                    </h3>
                    <p className="relative mt-1.5 max-w-[620px] text-[12px] leading-6 text-slate-400">
                      {stage.body}
                    </p>

                    <div className="relative mt-3 flex flex-wrap gap-1.5">
                      {stage.points.map((point) => (
                        <span
                          key={point}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px] font-medium text-slate-300"
                        >
                          <Check aria-hidden="true" className="h-2.5 w-2.5 text-[#7EE2B8]" />
                          {point}
                        </span>
                      ))}
                    </div>

                    {stage.id === 'permission' && (
                      <div className="relative mt-3 flex flex-wrap items-center gap-2 rounded-[9px] border border-white/10 bg-[#0B1330]/60 px-3 py-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[8px] font-semibold text-slate-400">
                          <Mic aria-hidden="true" className="h-2.5 w-2.5" /> Mic off
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[8px] font-semibold text-slate-400">
                          <Monitor aria-hidden="true" className="h-2.5 w-2.5" /> Screen off
                        </span>
                        <span className="text-[8px] text-slate-500">Default state before you start.</span>
                      </div>
                    )}

                    {stage.id === 'transcribe' && (
                      <div className="relative mt-3 rounded-[9px] border border-white/10 bg-[#0B1330]/60 px-3 py-2.5">
                        <p className="text-[8px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                          Transcript · example
                        </p>
                        <p className="mt-1 text-[10px] leading-4 text-slate-300">
                          “…so I brought both teams together and we compared the rollback options using
                          the on-call data.”
                        </p>
                      </div>
                    )}

                    {stage.id === 'retrieve' && (
                      <div className="relative mt-3 flex flex-wrap gap-1.5">
                        {['CV · Atlas', 'STAR · conflict', 'Role notes'].map((source) => (
                          <span
                            key={source}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#9A85F5]/25 bg-[#6B4FE0]/15 px-2 py-0.5 text-[8px] font-medium text-[#D6CBFF]"
                          >
                            <FileText aria-hidden="true" className="h-2.5 w-2.5" /> {source}
                          </span>
                        ))}
                      </div>
                    )}

                    {stage.id === 'draft' && (
                      <div className="relative mt-3 rounded-[9px] border border-[#9A85F5]/25 bg-[#6B4FE0]/15 px-3 py-2.5">
                        <p className="inline-flex items-center gap-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-[#D6CBFF]">
                          <Sparkles aria-hidden="true" className="h-2.5 w-2.5" /> AI suggestion · not your experience
                        </p>
                        <p className="mt-1 text-[10px] leading-4 text-slate-200">
                          Open with the disagreement, name the data you compared, then give the
                          verifiable result.
                        </p>
                      </div>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

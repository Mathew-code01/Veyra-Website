'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Check, Mic, MicOff, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { IllustratedPerson } from './illustrated-person';
import {
  ANSWER,
  END,
  EVIDENCE,
  INTENT_CHIPS,
  QUESTION,
  STEPS,
  STRUCTURE,
  frameAt,
  level,
} from './script';

const BARS = 56;
const TICK_MS = 70;

function formatClock(ms: number) {
  const s = 24 * 60 + Math.floor(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/** Reveal helper: space is always reserved, so nothing shifts as the scene fills in. */
const reveal = (on: boolean) =>
  `transition-all duration-500 ease-out ${on ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'}`;

function VideoTile({
  role,
  name,
  caption,
  speaking,
  t,
}: {
  role: 'interviewer' | 'candidate';
  name: string;
  caption: string;
  speaking: boolean;
  t: number;
}) {
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded-[10px] border bg-[#141a3a] transition-[border-color,box-shadow] duration-500 ${
        speaking
          ? 'border-[#A99AFF] shadow-[0_0_0_1px_rgba(169,154,255,0.4),0_0_36px_-6px_rgba(122,99,240,0.45)]'
          : 'border-white/10'
      }`}
    >
      <IllustratedPerson role={role} speaking={speaking} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(5,8,22,0.78))]" />
      <div className="absolute inset-x-2.5 bottom-2.5 flex items-end justify-between gap-2">
        <span className="min-w-0">
          <span className="block text-[9px] font-medium uppercase tracking-[0.14em] text-white/55">{caption}</span>
          <span className="block truncate text-[12px] font-semibold text-white">{name}</span>
        </span>
        <span
          aria-hidden="true"
          className={`flex h-6 items-center gap-[2px] rounded-md px-2 ${speaking ? 'bg-[#6B4FE0]/80' : 'bg-black/40'}`}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <i
              key={i}
              className="block w-[2px] rounded-full bg-white"
              style={{ height: `${4 + level(i * 3 + (role === 'candidate' ? 7 : 0), t, speaking) * 12}px`, opacity: speaking ? 1 : 0.5 }}
            />
          ))}
        </span>
      </div>
      <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-md border border-white/15 bg-[#080E22]/60 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur">
        {speaking ? <Mic aria-hidden="true" className="h-3 w-3 text-[#8BE2B7]" /> : <MicOff aria-hidden="true" className="h-3 w-3 text-white/45" />}
        {speaking ? 'Speaking' : 'Listening'}
      </span>
    </div>
  );
}

export function InterviewDemo() {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.4 });
  // Server and first client render show the finished scene: complete without JS,
  // identical on both sides (no hydration mismatch) and correct for reduced motion.
  const [t, setT] = useState<number>(END);
  const [playing, setPlaying] = useState(false);
  const armed = useRef(false);
  const last = useRef(0);

  // Arm once on the client: restart from the beginning, ready to play on first view.
  useEffect(() => {
    if (reduceMotion) return;
    armed.current = true;
    setT(0);
  }, [reduceMotion]);

  // First time the scene is seen, play it once.
  useEffect(() => {
    if (inView && armed.current) {
      armed.current = false;
      setPlaying(true);
    }
  }, [inView]);

  useEffect(() => {
    if (!playing || !inView) return;
    last.current = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = now - last.current;
      last.current = now;
      setT((prev) => {
        const next = Math.min(END, prev + dt);
        if (next >= END) setPlaying(false);
        return next;
      });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [playing, inView]);

  const replay = useCallback(() => {
    setT(0);
    setPlaying(true);
  }, []);
  const jump = useCallback((settled: number) => {
    setPlaying(false);
    setT(settled);
  }, []);

  const f = frameAt(t);
  const finished = t >= END;
  const interviewerSpeaking = f.speaker === 'interviewer';
  const candidateSpeaking = f.speaker === 'candidate';
  const waveSpeaker = f.speaker;

  return (
    <div ref={rootRef} role="group" aria-label="Illustrative live interview demonstration">
      <p className="sr-only">
        Illustrative scene. An interviewer asks about a difficult production incident. VEYRA, started by the
        candidate, shows the detected question, the matched intent, the candidate&apos;s own confirmed evidence and a
        labelled Situation, Task, Action, Result structure. The candidate then answers in their own words.
      </p>

      <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#0B1130] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.7),0_0_90px_-30px_rgba(107,79,224,0.35)]">
        {/* Call window chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
              Interview room · product illustration
            </span>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-semibold text-white/60">
            <span className="hidden items-center gap-1.5 min-[560px]:flex">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#7BE0B1]" />
              Connected
            </span>
            <span className="tabular-nums text-white/80">{formatClock(t)}</span>
          </div>
        </div>

        <div className="grid gap-3 p-3 min-[900px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] min-[900px]:gap-4 min-[900px]:p-4">
          {/* Call: video + captions */}
          <div className="flex min-w-0 flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              <VideoTile role="interviewer" name="Alex Morgan" caption="Interviewer" speaking={interviewerSpeaking} t={t} />
              <VideoTile role="candidate" name="You" caption="Candidate" speaking={candidateSpeaking} t={t} />
            </div>

            <div className="rounded-[10px] border border-white/10 bg-white/[0.04] p-3.5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B9A9FF]">
                  Live captions · illustrative
                </span>
                <span className="text-[10px] font-semibold text-white/45">
                  {waveSpeaker === 'interviewer' ? 'Interviewer' : waveSpeaker === 'candidate' ? 'You' : 'Quiet'}
                </span>
              </div>
              <div aria-hidden="true" className="flex h-9 items-center gap-[3px]">
                {Array.from({ length: BARS }, (_, i) => (
                  <span
                    key={i}
                    className={`h-full w-full max-w-[5px] origin-center rounded-full ${
                      waveSpeaker === 'candidate' ? 'bg-[#8BE2B7]' : 'bg-[#9A85F5]'
                    }`}
                    style={{
                      transform: `scaleY(${level(i, t, waveSpeaker !== null)})`,
                      opacity: waveSpeaker ? 0.95 : 0.35,
                    }}
                  />
                ))}
              </div>
              <div className="mt-3 min-h-[92px] space-y-2.5 text-[13px] leading-[1.5]">
                <p className={reveal(f.question.length > 0)}>
                  <span className="mr-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9A85F5]">Alex</span>
                  <span className="text-white">{f.question || '\u00A0'}</span>
                  {interviewerSpeaking && <span aria-hidden="true" className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-white/70" />}
                </p>
                <p className={reveal(f.answer.length > 0)}>
                  <span className="mr-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#8BE2B7]">You</span>
                  <span className="text-white/90">{f.answer || '\u00A0'}</span>
                  {candidateSpeaking && <span aria-hidden="true" className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-white/70" />}
                </p>
              </div>
            </div>
          </div>

          {/* VEYRA overlay */}
          <aside
            aria-label="VEYRA Live Copilot overlay, illustrative"
            className="flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-white/25 bg-white text-[#101936] shadow-[0_30px_60px_-16px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#E4E7F0] px-3 py-2.5">
              <span className="flex items-center gap-2 text-[11px] font-bold">
                <Image src="/brand/veyra-mark.svg" alt="" width={15} height={15} />
                VEYRA · Live Copilot
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide transition-colors duration-500 ${
                  f.captureOn ? 'bg-[#E8F7EF] text-[#1B7F52]' : 'bg-[#EEF0F6] text-[#6B7694]'
                }`}
              >
                <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${f.captureOn ? 'bg-[#2FB171]' : 'bg-[#9AA1B8]'}`} />
                {f.captureOn ? 'Capturing · you started it' : 'Capture off'}
              </span>
            </div>

            <div className="flex-1 space-y-3.5 bg-[#F8F9FD] p-3.5">
              <section className={reveal(f.question.length > 0)}>
                <h4 className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#6B4FE0]">Detected question</h4>
                <p className="mt-1 min-h-[2.6em] text-[12px] font-semibold leading-[1.45]">
                  {f.question.length >= QUESTION.length ? QUESTION : '…'}
                </p>
                <div className="mt-2 flex min-h-[22px] flex-wrap gap-1.5">
                  {INTENT_CHIPS.map((chip, i) => (
                    <span key={chip} className={`rounded-full border border-[#D9D1FA] bg-[#F0ECFF] px-2 py-0.5 text-[10px] font-semibold text-[#5A43C7] ${reveal(f.intentCount > i)}`}>
                      {chip}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#6B7694]">Your evidence · confirmed</h4>
                <ul className="mt-1.5 space-y-1.5">
                  {EVIDENCE.map((item, i) => (
                    <li key={item.source} className={`flex items-start gap-2 rounded-lg border border-[#E4E7F0] bg-white px-2.5 py-1.5 ${reveal(f.evidenceCount > i)}`}>
                      <Check aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0 text-[#2FB171]" />
                      <span className="min-w-0 text-[11px] leading-[1.35]">
                        <span className="font-bold text-[#6B7694]">{item.source} · </span>
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className={`rounded-lg border border-[#D9D1FA] bg-[#F3F0FF] p-2.5 ${reveal(f.guidanceCount > 0)}`}>
                <h4 className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#5A43C7]">
                  <Sparkles aria-hidden="true" className="h-3 w-3" />
                  AI suggestion · labelled
                </h4>
                <ol className="mt-1.5 space-y-1">
                  {STRUCTURE.map((row, i) => (
                    <li key={row.key} className={`flex items-baseline gap-2 text-[11px] leading-[1.35] ${reveal(f.guidanceCount > i)}`}>
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#6B4FE0] text-[9px] font-bold text-white">{row.key}</span>
                      <span><b>{row.label}.</b> <span className="text-[#4A5578]">{row.hint}</span></span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </aside>
        </div>
      </div>

      {/* Timeline: five beats, each one a real control */}
      <div className="mt-5 flex flex-col gap-4 min-[900px]:flex-row min-[900px]:items-start">
        <ol className="grid flex-1 grid-cols-2 gap-2 min-[700px]:grid-cols-5" aria-label="Demonstration steps">
          {STEPS.map((step, i) => {
            const next = STEPS[i + 1];
            const span = (next ? next.at : END) - step.at;
            const fill = Math.min(1, Math.max(0, (t - step.at) / span));
            const active = f.stepIndex === i;
            return (
              <li key={step.id} aria-current={active ? 'step' : undefined}>
                <button
                  type="button"
                  onClick={() => jump(step.settled)}
                  className="group block w-full rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A85F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B1C]"
                >
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/15">
                    <span className="block h-full origin-left rounded-full bg-[#9A85F5]" style={{ transform: `scaleX(${fill})` }} />
                  </span>
                  <span className={`mt-2.5 block text-[12px] font-semibold transition-colors ${active ? 'text-white' : 'text-white/55 group-hover:text-white/85'}`}>
                    <span className="mr-1.5 font-mono text-[10px] text-[#9A85F5]">0{i + 1}</span>
                    {step.label}
                  </span>
                  <span className="mt-0.5 hidden text-[11px] leading-[1.4] text-white/40 min-[700px]:block">{step.detail}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={finished ? replay : () => setPlaying((p) => !p)}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-white/20 bg-white/[0.05] px-4 text-[13px] font-semibold text-white transition-colors hover:border-[#9A85F5] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A85F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B1C]"
        >
          {finished ? (
            <><RotateCcw aria-hidden="true" className="h-4 w-4" /> Replay</>
          ) : playing ? (
            <><Pause aria-hidden="true" className="h-4 w-4" /> Pause</>
          ) : (
            <><Play aria-hidden="true" className="h-4 w-4" /> Play</>
          )}
        </button>
      </div>
    </div>
  );
}

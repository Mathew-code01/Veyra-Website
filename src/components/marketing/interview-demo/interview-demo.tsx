'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import {
  Check,
  Mic,
  MicOff,
  MonitorOff,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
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
      className={`relative aspect-[4/3] overflow-hidden rounded-[12px] border bg-[#121A3D] transition-[border-color,box-shadow] duration-300 ${
        speaking
          ? 'border-[#9A85F5]/80 shadow-[0_0_0_1px_rgba(154,133,245,0.4),0_12px_28px_-10px_rgba(107,79,224,0.45)]'
          : 'border-white/[0.12]'
      }`}
    >
      <IllustratedPerson role={role} speaking={speaking} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_54%,rgba(8,14,38,0.82))]"
      />
      <div className="absolute inset-x-2.5 bottom-2.5 flex items-end justify-between gap-2">
        <span className="min-w-0">
          <span className="block text-[9px] font-medium uppercase tracking-[0.14em] text-white/60">
            {caption}
          </span>
          <span className="block truncate text-[12px] font-semibold text-white">{name}</span>
        </span>
        <span
          aria-hidden="true"
          className={`flex h-6 items-center gap-[2px] rounded-md px-2 ${
            speaking ? 'bg-[#6B4FE0]/85' : 'bg-[#080E26]/65'
          }`}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <i
              key={i}
              className="block w-[2px] rounded-full bg-white transition-all duration-150"
              style={{
                height: `${4 + level(i * 3 + (role === 'candidate' ? 7 : 0), t, speaking) * 12}px`,
                opacity: speaking ? 1 : 0.45,
              }}
            />
          ))}
        </span>
      </div>
      <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-md border border-white/15 bg-[#080E26]/70 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/90 backdrop-blur">
        {speaking ? (
          <Mic aria-hidden="true" className="h-3 w-3 text-[#6FE0AB]" />
        ) : (
          <MicOff aria-hidden="true" className="h-3 w-3 text-white/50" />
        )}
        {speaking ? 'Speaking' : 'Listening'}
      </span>
    </div>
  );
}

export function InterviewDemo() {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.35 });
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

      <div className="overflow-hidden rounded-[20px] border border-white/[0.14] bg-[#0F173A] shadow-[0_28px_64px_-24px_rgba(7,12,34,0.65)]">
        {/* Call window chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.1] bg-[#0C1432] px-4 py-2.5">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ED6A5E]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F4BF4F]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#61C554]/80" />
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
              Interview room · product simulation
            </span>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-semibold text-white/70">
            <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 min-[560px]:inline-flex">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#6FE0AB]" />
              Local view · HD
            </span>
            <span className="tabular-nums text-white/85">{formatClock(t)}</span>
          </div>
        </div>

        <div className="grid gap-3.5 p-3.5 min-[900px]:grid-cols-[minmax(0,1.45fr)_minmax(0,1.05fr)] min-[900px]:gap-4 min-[900px]:p-4">
          {/* Left column: realistic video call + transcription + call control dock */}
          <div className="flex min-w-0 flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              <VideoTile role="interviewer" name="Alex Morgan" caption="Interviewer" speaking={interviewerSpeaking} t={t} />
              <VideoTile role="candidate" name="You" caption="Candidate" speaking={candidateSpeaking} t={t} />
            </div>

            <div className="flex-1 rounded-[12px] border border-white/[0.1] bg-[#0B122E] p-3.5">
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6BDFB]">
                  Live captions · illustrative
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-white/60">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      waveSpeaker === 'candidate'
                        ? 'bg-[#6FE0AB]'
                        : waveSpeaker === 'interviewer'
                          ? 'bg-[#9A85F5]'
                          : 'bg-white/30'
                    }`}
                  />
                  {waveSpeaker === 'interviewer'
                    ? 'Alex Morgan speaking'
                    : waveSpeaker === 'candidate'
                      ? 'You speaking'
                      : f.captureOn
                        ? 'Listening for voice'
                        : 'Capture paused'}
                </span>
              </div>

              <div aria-hidden="true" className="flex h-8 items-center gap-[3px] rounded-lg bg-white/[0.025] px-2">
                {Array.from({ length: BARS }, (_, i) => (
                  <span
                    key={i}
                    className={`h-full w-full max-w-[5px] origin-center rounded-full transition-opacity duration-200 ${
                      waveSpeaker === 'candidate' ? 'bg-[#6FE0AB]' : 'bg-[#9A85F5]'
                    }`}
                    style={{
                      transform: `scaleY(${level(i, t, waveSpeaker !== null)})`,
                      opacity: waveSpeaker ? 0.92 : 0.25,
                    }}
                  />
                ))}
              </div>

              <div className="mt-3 min-h-[82px] space-y-2 text-[13px] leading-[1.5]">
                {f.question.length === 0 ? (
                  <p className="text-[12px] text-white/45">
                    {f.captureOn
                      ? 'Microphone ready — spoken questions appear here in real time.'
                      : 'Press Start in VEYRA Desktop to enable speech transcription.'}
                  </p>
                ) : (
                  <p>
                    <span className="mr-2 rounded bg-[#6B4FE0]/25 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#C9BEFF]">
                      Alex
                    </span>
                    <span className="text-white">{f.question}</span>
                    {interviewerSpeaking && (
                      <span aria-hidden="true" className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-white/80" />
                    )}
                  </p>
                )}

                {f.answer.length > 0 && (
                  <p>
                    <span className="mr-2 rounded bg-[#1F8A5B]/30 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#8CE6BD]">
                      You
                    </span>
                    <span className="text-white/90">{f.answer}</span>
                    {candidateSpeaking && (
                      <span aria-hidden="true" className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-white/80" />
                    )}
                  </p>
                )}
              </div>
            </div>

            {/* Call dock */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-white/[0.08] bg-[#0B122E]/85 px-3 py-2 text-[10px] font-medium text-white/65">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-2 py-1 text-white/80">
                  <Mic aria-hidden="true" className="h-3 w-3 text-[#6FE0AB]" />
                  Audio
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-2 py-1 text-white/80">
                  <Video aria-hidden="true" className="h-3 w-3 text-[#9A85F5]" />
                  Camera
                </span>
                <span className="hidden items-center gap-1 rounded-md bg-white/[0.04] px-2 py-1 text-white/55 sm:inline-flex">
                  <MonitorOff aria-hidden="true" className="h-3 w-3" />
                  Screen share off
                </span>
              </div>
              <span className="text-[10px] text-white/45">VEYRA runs in its own window</span>
            </div>
          </div>

          {/* Right column: VEYRA Live Copilot compact overlay (always populated, never blank white) */}
          <aside
            aria-label="VEYRA Live Copilot overlay, illustrative"
            className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#E4E7F0] bg-white text-[#101936] shadow-[0_18px_42px_-16px_rgba(7,12,34,0.45)]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#E4E7F0] bg-white px-3.5 py-2.5">
              <span className="flex items-center gap-2 text-[11px] font-bold tracking-tight">
                <Image src="/brand/veyra-mark.svg" alt="" width={16} height={16} />
                VEYRA · Live Copilot
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wide transition-colors duration-300 ${
                  f.captureOn ? 'bg-[#E8F7EF] text-[#1B7F52]' : 'bg-[#EEF0F6] text-[#6B7694]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${f.captureOn ? 'bg-[#2FB171]' : 'bg-[#9AA1B8]'}`}
                />
                {f.captureOn ? 'Capturing · you started it' : 'Capture off'}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-3 bg-[#F7F8FC] p-3.5">
              <div className="space-y-3">
                {/* Detected Question & Intent */}
                <section className="rounded-[10px] border border-[#E4E7F0] bg-white p-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#6B4FE0]">
                      Detected question
                    </h4>
                    <span className="text-[9px] font-medium text-[#8B93AA]">
                      {f.question.length >= QUESTION.length ? 'Matched' : f.captureOn ? 'Listening…' : 'Idle'}
                    </span>
                  </div>
                  <p className="mt-1.5 min-h-[2.4em] text-[12px] font-semibold leading-[1.45] text-[#0F1B3D]">
                    {f.question.length >= QUESTION.length
                      ? QUESTION
                      : f.question.length > 0
                        ? f.question
                        : 'Question transcript will populate here once capture starts.'}
                  </p>
                  <div className="mt-2 flex min-h-[22px] flex-wrap gap-1.5">
                    {f.intentCount > 0 ? (
                      INTENT_CHIPS.map((chip, i) => (
                        <span
                          key={chip}
                          className={`rounded-full border border-[#D9D1FA] bg-[#F0ECFF] px-2 py-0.5 text-[10px] font-semibold text-[#5A43C7] transition-all duration-300 ${
                            f.intentCount > i ? 'opacity-100 translate-y-0' : 'opacity-30'
                          }`}
                        >
                          {chip}
                        </span>
                      ))
                    ) : (
                      <span className="text-[10px] text-[#8B93AA]">Intent classification ready</span>
                    )}
                  </div>
                </section>

                {/* Confirmed Evidence */}
                <section>
                  <h4 className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#6B7694]">
                    Your evidence · confirmed
                  </h4>
                  <ul className="mt-1.5 space-y-1.5">
                    {EVIDENCE.map((item, i) => {
                      const active = f.evidenceCount > i;
                      return (
                        <li
                          key={item.source}
                          className={`flex items-start gap-2 rounded-lg border px-2.5 py-1.5 transition-all duration-300 ${
                            active
                              ? 'border-[#D5E9DE] bg-white opacity-100'
                              : 'border-[#E9ECF4] bg-white/60 opacity-55'
                          }`}
                        >
                          <Check
                            aria-hidden="true"
                            className={`mt-0.5 h-3 w-3 shrink-0 ${
                              active ? 'text-[#2FB171]' : 'text-[#C2C8DA]'
                            }`}
                          />
                          <span className="min-w-0 text-[11px] leading-[1.35]">
                            <span className="font-bold text-[#59647D]">{item.source} · </span>
                            <span className={active ? 'text-[#0F1B3D]' : 'text-[#8E96AC]'}>
                              {item.text}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                {/* Labelled STAR Guidance */}
                <section
                  className={`rounded-[10px] border p-3 transition-colors duration-300 ${
                    f.guidanceCount > 0
                      ? 'border-[#D4CBFC] bg-[#F3F0FF]'
                      : 'border-[#E4E7F0] bg-white/75'
                  }`}
                >
                  <h4 className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#5A43C7]">
                    <Sparkles aria-hidden="true" className="h-3 w-3" />
                    AI suggestion · labelled
                  </h4>
                  <ol className="mt-1.5 space-y-1.5">
                    {STRUCTURE.map((row, i) => {
                      const active = f.guidanceCount > i;
                      return (
                        <li
                          key={row.key}
                          className={`flex items-baseline gap-2 text-[11px] leading-[1.35] transition-opacity duration-300 ${
                            active ? 'opacity-100' : 'opacity-40'
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded text-[9px] font-bold ${
                              active ? 'bg-[#6B4FE0] text-white' : 'bg-[#E4E7F0] text-[#6B7694]'
                            }`}
                          >
                            {row.key}
                          </span>
                          <span>
                            <b>{row.label}.</b>{' '}
                            <span className="text-[#4A5578]">{row.hint}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              </div>

              <div className="flex items-center justify-between border-t border-[#E4E7F0] pt-2 text-[10px] text-[#6B7694]">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck aria-hidden="true" className="h-3 w-3 text-[#6B4FE0]" />
                  Evidence separate from AI draft
                </span>
                <span className="rounded bg-[#E8E3FF] px-1.5 py-0.5 text-[9px] font-semibold text-[#5A43C7]">
                  Overlay view
                </span>
              </div>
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
                  className="group block w-full rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A85F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
                >
                  <span className="block h-[3px] overflow-hidden rounded-full bg-white/15">
                    <span
                      className="block h-full origin-left rounded-full bg-[#9A85F5]"
                      style={{ transform: `scaleX(${fill})` }}
                    />
                  </span>
                  <span
                    className={`mt-2.5 block text-[12px] font-semibold transition-colors ${
                      active ? 'text-white' : 'text-white/60 group-hover:text-white/90'
                    }`}
                  >
                    <span className="mr-1.5 font-mono text-[10px] text-[#9A85F5]">0{i + 1}</span>
                    {step.label}
                  </span>
                  <span className="mt-0.5 hidden text-[11px] leading-[1.4] text-white/45 min-[700px]:block">
                    {step.detail}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={finished ? replay : () => setPlaying((p) => !p)}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-white/20 bg-white/[0.06] px-4 text-[13px] font-semibold text-white transition-colors hover:border-[#9A85F5] hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A85F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
        >
          {finished ? (
            <>
              <RotateCcw aria-hidden="true" className="h-4 w-4" /> Replay
            </>
          ) : playing ? (
            <>
              <Pause aria-hidden="true" className="h-4 w-4" /> Pause
            </>
          ) : (
            <>
              <Play aria-hidden="true" className="h-4 w-4" /> Play
            </>
          )}
        </button>
      </div>
    </div>
  );
}

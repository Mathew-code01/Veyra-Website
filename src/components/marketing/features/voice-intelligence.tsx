'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  AudioLines,
  Check,
  CircleStop,
  FileText,
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const STAGES = [
  { label: 'Voice input', short: 'Speak', icon: Mic },
  { label: 'Speech to text', short: 'Transcribe', icon: AudioLines },
  { label: 'Reasoning', short: 'Ground', icon: Sparkles },
  { label: 'Response', short: 'Draft', icon: FileText },
  { label: 'Voice output', short: 'Read aloud', icon: Volume2 },
] as const;

const TRANSCRIPT =
  'I noticed the release was slipping, so I brought both teams together and we compared the rollback options using the on-call data.';

function Waveform({
  active,
  bars = 18,
  className = '',
}: {
  active: boolean;
  bars?: number;
  className?: string;
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const heights = [10, 22, 14, 30, 18, 34, 12, 26, 16, 32, 20, 28, 11, 24, 15, 30, 13, 21];

  return (
    <div aria-hidden="true" className={`flex h-10 items-end gap-1 ${className}`}>
      {Array.from({ length: bars }).map((_, index) => {
        const base = heights[index % heights.length] ?? 16;
        return (
          <motion.span
            key={index}
            className="w-1 rounded-full bg-[#B9A9FF]"
            initial={{ height: base }}
            animate={
              active && !reduceMotion
                ? { height: [base, Math.max(6, base * 0.35), Math.min(36, base * 1.2), base] }
                : { height: base }
            }
            transition={
              active && !reduceMotion
                ? { duration: 1.4 + (index % 4) * 0.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.04 }
                : { duration: 0 }
            }
          />
        );
      })}
    </div>
  );
}

export function VoiceIntelligenceSection() {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setSpeechSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (!playing) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      return;
    }
    if (stage >= STAGES.length - 1) {
      setPlaying(false);
      return;
    }
    timerRef.current = window.setTimeout(() => setStage((current) => Math.min(current + 1, STAGES.length - 1)), 2600);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [playing, stage]);

  const startDemo = () => {
    if (stage >= STAGES.length - 1) setStage(0);
    setPlaying(true);
  };

  const speakSample = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      'Open with the disagreement, name the data you compared, describe the decision you facilitated, then give the verifiable result.',
    );
    utterance.rate = 0.98;
    utterance.pitch = 1;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, []);

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  return (
    <section id="voice" className="relative scroll-mt-24 overflow-hidden bg-[#0B1330] py-16 text-white min-[900px]:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(185,169,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(185,169,255,0.08) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, #000 10%, transparent 80%)',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, #000 10%, transparent 80%)',
          }}
        />
        <div className="absolute left-1/2 top-[-260px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.30),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel light>03 / Voice intelligence</ChapterLabel>
            <h2 className="mt-4 max-w-[720px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-white min-[700px]:text-[44px]">
              Speak naturally. Read the answer, or hear it.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-slate-300 min-[900px]:col-span-5 min-[900px]:justify-self-end">
            Voice is a mode, not a default. When you enable the microphone, speech can become text;
            when you enable voice output, a drafted answer can be read aloud. Either can stay off.
          </p>
        </div>

        <div className="mt-9 overflow-hidden rounded-[20px] border border-white/10 bg-[#111A3D] shadow-[0_30px_80px_rgba(0,0,0,0.28)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 min-[700px]:px-5">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400">
                Voice loop · illustrative
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F8A5B]" aria-hidden="true" />
              No microphone access on this page
            </span>
          </div>

          <div className="grid gap-0 min-[980px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="border-b border-white/10 p-5 min-[700px]:p-6 min-[980px]:border-b-0 min-[980px]:border-r">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">Stage</span>
                <span className="text-[10px] font-semibold text-slate-400">
                  {String(stage + 1).padStart(2, '0')} / {String(STAGES.length).padStart(2, '0')}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {STAGES.map(({ label, short, icon: Icon }, index) => {
                  const selected = index === stage;
                  const complete = index < stage;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setStage(index);
                      }}
                      aria-pressed={selected}
                      className={[
                        'flex w-full items-center gap-3 rounded-[10px] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A3D]',
                        selected
                          ? 'border-[#9A85F5]/45 bg-[#6B4FE0]/20'
                          : 'border-transparent hover:border-white/10 hover:bg-white/[0.04]',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'grid h-7 w-7 shrink-0 place-items-center rounded-lg border',
                          selected
                            ? 'border-[#9A85F5]/40 bg-[#6B4FE0]/30 text-[#D6CBFF]'
                            : complete
                              ? 'border-[#1F8A5B]/30 bg-[#1F8A5B]/15 text-[#7EE2B8]'
                              : 'border-white/10 bg-white/5 text-slate-400',
                        ].join(' ')}
                      >
                        {complete ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Icon aria-hidden="true" className="h-3.5 w-3.5" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block text-[12px] font-semibold ${selected ? 'text-white' : 'text-slate-300'}`}>
                          {label}
                        </span>
                        <span className="mt-0.5 block text-[9px] text-slate-500">{short}</span>
                      </span>
                      {selected && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9A9FF]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={playing ? () => setPlaying(false) : startDemo}
                  className="inline-flex h-9 items-center gap-2 rounded-[9px] bg-white px-3.5 text-[11px] font-semibold text-[#0B1330] transition-colors hover:bg-[#F5F2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A3D]"
                >
                  {playing ? <CircleStop aria-hidden="true" className="h-3.5 w-3.5" /> : <Play aria-hidden="true" className="h-3.5 w-3.5 fill-current" />}
                  {playing ? 'Pause walkthrough' : 'Play walkthrough'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setStage(0);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[9px] border border-white/15 bg-white/5 px-3 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111A3D]"
                >
                  <RotateCcw aria-hidden="true" className="h-3 w-3" /> Reset
                </button>
              </div>
            </div>

            <div className="relative min-h-[330px] p-5 min-[700px]:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B9A9FF]">
                  <AudioLines aria-hidden="true" className="h-3.5 w-3.5" />
                  {STAGES[stage]!.label}
                </span>
                <span aria-live="polite" className="text-[10px] text-slate-500">
                  {stage === 0
                    ? 'Microphone is off until you start'
                    : stage === 1
                      ? 'Transcript preview'
                      : stage === 2
                        ? 'Evidence matching'
                        : stage === 3
                          ? 'Labelled AI suggestion'
                          : 'Optional voice output'}
                </span>
              </div>

              <div className="mt-4">
                {stage === 0 && (
                  <div className="rounded-[14px] border border-white/10 bg-[#0B1330]/60 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[12px] font-semibold text-white">Listening is a choice</p>
                        <p className="mt-1 text-[10px] leading-4 text-slate-400">
                          Press Start in a supported Desktop session. The mic state stays visible.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1F8A5B]/25 bg-[#1F8A5B]/10 px-2.5 py-1 text-[9px] font-semibold text-[#7EE2B8]">
                        <Mic aria-hidden="true" className="h-3 w-3" /> Ready
                      </span>
                    </div>
                    <div className="mt-5 flex items-center gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#9A85F5]/30 bg-[#6B4FE0]/20 text-[#D6CBFF]">
                        <Mic aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <Waveform active={playing || stage === 0} bars={22} className="flex-1" />
                    </div>
                    <div className="mt-4 grid gap-1.5 min-[520px]:grid-cols-2">
                      {['Mic off until you start', 'Type instead if you prefer', 'Pause or stop any time', 'Nothing is recorded here'].map((item) => (
                        <div key={item} className="flex items-center gap-1.5 text-[9px] font-medium text-slate-300">
                          <Check aria-hidden="true" className="h-2.5 w-2.5 shrink-0 text-[#7EE2B8]" />
                          {item}
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-[9px] text-slate-500">Illustration only. This website cannot access your microphone.</p>
                  </div>
                )}

                {stage === 1 && (
                  <div className="rounded-[14px] border border-white/10 bg-[#0B1330]/60 p-4">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500">Live transcript</p>
                    <p className="mt-2 text-[12px] leading-6 text-slate-200">
                      {TRANSCRIPT.split(' ').map((word, index) => (
                        <motion.span
                          key={`${word}-${index}`}
                          initial={{ opacity: 0.35 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: reduceMotion ? 0 : 0.2, delay: reduceMotion ? 0 : index * 0.025 }}
                          className={index < 5 ? 'text-white' : 'text-slate-300'}
                        >
                          {word}{' '}
                        </motion.span>
                      ))}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                      <span className="rounded-full bg-[#1F8A5B]/15 px-2.5 py-1 text-[9px] font-semibold text-[#7EE2B8]">Speech to text</span>
                      <span className="text-[9px] text-slate-500">Segmented as you speak; review before it is used.</span>
                    </div>
                  </div>
                )}

                {stage === 2 && (
                  <div className="space-y-2.5">
                    <div className="rounded-[14px] border border-[#9A85F5]/25 bg-[#6B4FE0]/15 p-4">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#D6CBFF]">Question understood</p>
                      <p className="mt-1.5 text-[12px] font-medium leading-5 text-white">
                        “Tell me about a time you resolved a conflict within a team.”
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {['Behavioural', 'Conflict', 'STAR', 'Result'].map((tag) => (
                          <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[8px] font-medium text-slate-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[12px] border border-white/10 bg-[#0B1330]/60 p-3.5">
                      <div className="flex items-center gap-2">
                        <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#7EE2B8]" />
                        <span className="text-[10px] font-semibold text-slate-200">Evidence matched from your context</span>
                      </div>
                      <p className="mt-1.5 text-[10px] leading-4 text-slate-400">
                        Project Atlas · release conflict · cross-team decision log. Candidate-confirmed, not generated.
                      </p>
                    </div>
                  </div>
                )}

                {stage === 3 && (
                  <div className="rounded-[14px] border border-[#9A85F5]/30 bg-[#6B4FE0]/15 p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#D6CBFF]">
                        <Sparkles aria-hidden="true" className="h-3 w-3" /> AI suggestion
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[8px] font-semibold text-slate-300">
                        Not your experience
                      </span>
                    </div>
                    <p className="mt-2 text-[12px] leading-6 text-slate-100">
                      Open with the disagreement, name the data you compared, describe the decision you
                      facilitated, then give the verifiable result.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-white/10 px-2 py-1 text-[8px] font-medium text-slate-200">Grounded in Project Atlas</span>
                      <span className="rounded-full bg-white/10 px-2 py-1 text-[8px] font-medium text-slate-200">STAR · release conflict</span>
                    </div>
                  </div>
                )}

                {stage === 4 && (
                  <div className="space-y-3">
                    <div className="rounded-[14px] border border-white/10 bg-[#0B1330]/60 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[12px] font-semibold text-white">Read the suggestion aloud</p>
                          <p className="mt-1 text-[10px] leading-4 text-slate-400">
                            Optional voice output. You can keep it off and read the text instead.
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9A85F5]/30 bg-[#6B4FE0]/15 px-2.5 py-1 text-[9px] font-semibold text-[#D6CBFF]">
                          <Volume2 aria-hidden="true" className="h-3 w-3" /> Voice
                        </span>
                      </div>
                      <div className="mt-4 flex items-center gap-3 rounded-[10px] border border-white/10 bg-white/5 px-3 py-2.5">
                        <button
                          type="button"
                          onClick={speaking ? stopSpeaking : speakSample}
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#0B1330] transition-colors hover:bg-[#F5F2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A9FF]"
                          aria-label={speaking ? 'Stop the browser voice preview' : 'Play the browser voice preview'}
                        >
                          {speaking ? <CircleStop aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4 fill-current" />}
                        </button>
                        <Waveform active={speaking} bars={20} className="flex-1" />
                        <span className="font-mono text-[10px] tabular-nums text-slate-400">{speaking ? '0:06' : '0:00'}</span>
                      </div>
                      <p className="mt-2.5 text-[9px] leading-4 text-slate-500">
                        {speechSupported
                          ? 'Browser preview uses your device speech synthesis. No audio is sent to VEYRA by this page.'
                          : 'Your browser does not expose speech synthesis. The Desktop app uses its own configured voice output.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStage(3)}
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#B9A9FF] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A9FF]"
                    >
                      Back to the text response <ArrowRight aria-hidden="true" className="h-3 w-3 rotate-180" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 bg-white/[0.03] px-4 py-3 min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between min-[700px]:px-5">
            <p className="text-[10px] leading-4 text-slate-400">
              Voice input and output depend on your Desktop release, microphone permission, configured
              provider and device. Nothing on this page records audio.
            </p>
            <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold text-slate-500">
              <ShieldCheckIcon /> Permission-based
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShieldCheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3 w-3" fill="none">
      <path d="M8 1.8 13 3.6v4.1c0 3-2.1 5.2-5 6.5-2.9-1.3-5-3.5-5-6.5V3.6L8 1.8Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="m5.7 7.8 1.5 1.5 3.1-3.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

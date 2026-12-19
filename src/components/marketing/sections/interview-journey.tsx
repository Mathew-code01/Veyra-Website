'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Check, FileText, MicOff, Sparkles } from 'lucide-react';
import { useInView, useReducedMotion } from 'framer-motion';
import { gsap, registerGsap, useGSAP } from '@/lib/gsap-client';

registerGsap();

const SCENES = [
  {
    id: 'enter',
    num: '01',
    title: 'You enter the interview',
    body: 'The call is on the desktop. VEYRA stays in its own window — never mixed into the meeting until you decide to use it.',
  },
  {
    id: 'question',
    num: '02',
    title: 'A question arrives',
    body: 'Type or paste what was asked. Capture stays off until you start it in Desktop. This page never listens.',
  },
  {
    id: 'understand',
    num: '03',
    title: 'VEYRA reads the intent',
    body: 'The question is classified — behavioural, technical, or otherwise — so the structure of a useful answer can be framed.',
  },
  {
    id: 'evidence',
    num: '04',
    title: 'Your evidence is retrieved',
    body: 'Confirmed CV facts and STAR stories you authorised are pulled forward. Generated ideas stay visibly separate.',
  },
  {
    id: 'generate',
    num: '05',
    title: 'Guidance is composed',
    body: 'A labelled suggestion appears with a talking structure. It is assistance, not a claim about your experience.',
  },
  {
    id: 'present',
    num: '06',
    title: 'The overlay stays beside you',
    body: 'The Live Copilot remains compact and always-on-top when you need it — and hidden the moment you do not.',
  },
] as const;

function VideoTiles() {
  const [activeSpeaker, setActiveSpeaker] = useState(0);
  const [captionIndex, setCaptionIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const previewRef = useRef<HTMLDivElement>(null);
  const inView = useInView(previewRef, { amount: 0.2 });
  const captions = [
    '“Tell me about a time you handled a difficult production incident.”',
    '“I started by isolating the impact and communicating the rollback plan.”',
    '“What did you change afterwards to prevent it happening again?”',
  ];
  const tiles = [
    {
      label: 'Alex Morgan',
      role: 'Interviewer',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=88',
      alt: 'Illustrative interviewer video frame',
    },
    {
      label: 'Candidate',
      role: 'You',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=88',
      alt: 'Illustrative candidate video frame',
    },
  ];

  useEffect(() => {
    if (reduceMotion || !inView) return;
    const speakerTimer = window.setInterval(() => {
      setActiveSpeaker((current) => (current === 0 ? 1 : 0));
    }, 4200);
    const captionTimer = window.setInterval(() => {
      setCaptionIndex((current) => (current + 1) % captions.length);
    }, 4600);
    return () => {
      window.clearInterval(speakerTimer);
      window.clearInterval(captionTimer);
    };
  }, [captions.length, inView, reduceMotion]);

  return (
    <div ref={previewRef} className="journey-env relative flex h-full flex-col bg-[#080E22] p-2.5 sm:p-3">
      <div className="mb-2.5 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/10 text-[9px] font-bold text-white">V</span>
          <span>
            <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-white/45">Interview room</span>
            <span className="block text-[10px] font-semibold text-white/90">Product walkthrough · illustrative</span>
          </span>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[8px] font-semibold tracking-wide text-white/75">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7BE0B1]" />
          SESSION PREVIEW
        </span>
      </div>

      <div className="relative grid min-h-0 flex-1 grid-cols-2 gap-2">
        {tiles.map((tile, index) => {
          const speaking = activeSpeaker === index;
          return (
            <div
              key={tile.role}
              className={`journey-video-tile journey-video-tile--${index === 0 ? 'interviewer' : 'candidate'} relative min-h-[190px] overflow-hidden rounded-[12px] border bg-[#1A2140] transition-all duration-500 ${speaking ? 'border-[#A99AFF] shadow-[0_0_0_1px_rgba(169,154,255,0.42),0_0_34px_rgba(122,99,240,0.18)]' : 'border-white/10'}`}
            >
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                unoptimized
                sizes="(max-width: 700px) 45vw, 520px"
                className="journey-video-image object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,22,0.12),transparent_35%,rgba(5,9,22,0.82))]" />
              <div className="journey-video-scan pointer-events-none absolute inset-0 opacity-30" />
              <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-md border border-white/15 bg-[#080E22]/55 px-2 py-1 backdrop-blur-md">
                <span className={`h-1.5 w-1.5 rounded-full ${speaking ? 'bg-[#8BE2B7]' : 'bg-white/40'}`} />
                <span className="text-[8px] font-semibold uppercase tracking-[0.12em] text-white/85">{speaking ? 'Speaking' : 'Listening'}</span>
              </div>
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between gap-2">
                <span className="min-w-0">
                  <span className="block text-[8px] font-medium uppercase tracking-[0.13em] text-white/55">{tile.role}</span>
                  <span className="mt-0.5 block truncate text-[11px] font-semibold text-white">{tile.label}</span>
                </span>
                <span className={`journey-speaking-indicator flex h-6 items-center gap-[2px] rounded-md px-2 backdrop-blur ${speaking ? 'bg-[#6B4FE0]/70' : 'bg-black/35'}`}>
                  {[0, 1, 2, 3, 4, 5].map((bar) => <i key={bar} />)}
                </span>
              </div>
              {speaking && <span className="journey-speaker-ring pointer-events-none absolute inset-0 rounded-[12px]" />}
            </div>
          );
        })}
      </div>

      <div className="journey-caption-shell relative z-10 mx-auto -mt-2 w-[88%] rounded-xl border border-white/15 bg-[#111A35]/95 px-4 py-3 text-center shadow-[0_14px_36px_rgba(0,0,0,0.3)] backdrop-blur-xl">
        <span className="mb-1 block text-[8px] font-bold uppercase tracking-[0.16em] text-[#B9A9FF]">Live captions · illustrative</span>
        <p key={captionIndex} className="journey-caption-line text-[10px] font-medium leading-4 text-white sm:text-[11px] sm:leading-5">
          {captions[captionIndex]}
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2">
        <div className="flex items-center gap-2 text-[8px] font-semibold text-white/65">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/10"><MicOff className="h-3 w-3" /></span>
          <span>Mic &amp; screen capture off</span>
        </div>
        <div className="flex items-center gap-1.5 text-[8px] font-semibold text-[#CFC6FF]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9A85F5]" />
          VEYRA demo layer
        </div>
      </div>
    </div>
  );
}

function QuestionCard() {
  return (
    <div className="journey-question absolute left-4 right-4 top-4 rounded-xl border border-white/10 bg-[#0E142C]/92 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.28)] min-[700px]:left-6 min-[700px]:right-[38%]">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9AA1B8]">
        Interviewer
      </p>
      <p className="mt-2 text-[15px] font-medium leading-6 text-white">
        “Tell me about a time you handled a production incident.”
      </p>
    </div>
  );
}

function IntentChips() {
  const chips = ['Behavioural', 'Incident response', 'Ownership', 'Follow-up'];
  return (
    <div className="journey-intent absolute left-4 right-4 top-[7.5rem] hidden flex-wrap gap-2 min-[700px]:left-6 min-[700px]:right-[38%] min-[900px]:flex">
      {chips.map((chip) => (
        <span
          key={chip}
          className="journey-chip rounded-full border border-[#6B4FE0]/40 bg-[#6B4FE0]/15 px-3 py-1 text-[11px] font-semibold text-[#D6CBFF]"
        >
          {chip}
        </span>
      ))}
    </div>
  );
}

function EvidenceStack() {
  const items = [
    { source: 'CV', text: 'On-call lead, payments platform', verified: true },
    { source: 'STAR', text: 'Rollback in 14 minutes, post-mortem owned', verified: true },
    { source: 'Notes', text: 'Target role: senior backend', verified: true },
  ];
  return (
    <div className="journey-evidence absolute bottom-4 left-4 right-4 hidden space-y-2 min-[700px]:bottom-5 min-[700px]:left-6 min-[700px]:right-[42%] min-[900px]:block">
      {items.map((item) => (
        <div
          key={item.source}
          className="journey-evidence-card flex items-start gap-2 rounded-lg border border-white/10 bg-[#121A36] px-3 py-2.5"
        >
          <FileText aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A85F5]" />
          <span className="min-w-0">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9AA1B8]">
              {item.source} · confirmed
            </span>
            <span className="mt-0.5 block text-[12px] text-white/90">{item.text}</span>
          </span>
          <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#46C28A]" />
        </div>
      ))}
    </div>
  );
}

function GuidanceCard() {
  return (
    <div className="journey-guidance absolute right-4 top-[8.5rem] w-[min(100%,280px)] rounded-xl border border-[#6B4FE0]/35 bg-[#16122C] p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.35)] min-[700px]:right-5">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B9A9FF]">
        <Sparkles aria-hidden="true" className="h-3 w-3" />
        AI suggestion · labelled
      </div>
      <p className="mt-2 text-[13px] leading-5 text-white/92">
        Frame the signal, your role in the fix, and the change that followed. Do not present this as a quote from your CV.
      </p>
    </div>
  );
}

function OverlayDock() {
  return (
    <div className="journey-overlay absolute bottom-3 right-3 w-[48%] overflow-hidden rounded-[14px] border border-white/25 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.48)] min-[700px]:bottom-6 min-[700px]:right-6 min-[700px]:w-[40%]">
      <div className="flex items-center justify-between border-b border-[#E4E7F0] bg-white px-3 py-2">
        <span className="flex items-center gap-2 text-[10px] font-bold text-[#101936]">
          <Image src="/brand/veyra-mark.svg" alt="" width={14} height={14} />
          VEYRA · Live Copilot
        </span>
        <span className="inline-flex items-center gap-1 text-[8px] font-semibold uppercase tracking-wide text-[#6B7694]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9A85F5]" /> Overlay preview
        </span>
      </div>
      <Image
        src="/images/desktop/live-copilot-overlay.png"
        alt="Actual VEYRA Live Copilot desktop overlay interface"
        width={900}
        height={1000}
        unoptimized
        className="block h-auto w-full"
      />
    </div>
  );
}

export function InterviewJourneySection() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(
        '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
        () => {
          const stage = root.querySelector<HTMLElement>('.journey-stage');
          const copies = gsap.utils.toArray<HTMLElement>('.journey-copy');
          const ticks = gsap.utils.toArray<HTMLElement>('.journey-tick');
          if (copies.length < SCENES.length || ticks.length < SCENES.length) return;
          const copy = copies as [
            HTMLElement,
            HTMLElement,
            HTMLElement,
            HTMLElement,
            HTMLElement,
            HTMLElement,
          ];
          const progress = ticks as [
            HTMLElement,
            HTMLElement,
            HTMLElement,
            HTMLElement,
            HTMLElement,
            HTMLElement,
          ];

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: '+=420%',
              pin: stage,
              scrub: 0.65,
              anticipatePin: 1,
            },
          });

          gsap.set(copy, { autoAlpha: 0, y: 18 });
          gsap.set(copy[0], { autoAlpha: 1, y: 0 });
          gsap.set('.journey-question', { autoAlpha: 0, y: 16 });
          gsap.set('.journey-intent', { autoAlpha: 0 });
          gsap.set('.journey-chip', { autoAlpha: 0, y: 8 });
          gsap.set('.journey-evidence', { autoAlpha: 0 });
          gsap.set('.journey-evidence-card', { autoAlpha: 0, x: -18 });
          gsap.set('.journey-guidance', { autoAlpha: 0, y: 20, scale: 0.96 });
          gsap.set('.journey-overlay', { autoAlpha: 0, y: 28, scale: 0.94 });
          gsap.set('.journey-env', { scale: 1.04, filter: 'brightness(0.7)' });

          tl.to('.journey-env', { scale: 1, filter: 'brightness(1)', duration: 0.8 }, 0)
            .to(copy[0], { autoAlpha: 1, y: 0, duration: 0.2 }, 0)
            .to(progress[0], { backgroundColor: '#9A85F5', duration: 0.1 }, 0)

            .to(copy[0], { autoAlpha: 0, y: -12, duration: 0.35 }, 0.85)
            .to(copy[1], { autoAlpha: 1, y: 0, duration: 0.4 }, 0.95)
            .to('.journey-question', { autoAlpha: 1, y: 0, duration: 0.45 }, 1)
            .to(progress[1], { backgroundColor: '#9A85F5', duration: 0.1 }, 1)

            .to(copy[1], { autoAlpha: 0, y: -12, duration: 0.35 }, 1.8)
            .to(copy[2], { autoAlpha: 1, y: 0, duration: 0.4 }, 1.9)
            .to('.journey-intent', { autoAlpha: 1, duration: 0.2 }, 2)
            .to('.journey-chip', { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.35 }, 2)
            .to(progress[2], { backgroundColor: '#9A85F5', duration: 0.1 }, 2)

            .to(copy[2], { autoAlpha: 0, y: -12, duration: 0.35 }, 2.7)
            .to(copy[3], { autoAlpha: 1, y: 0, duration: 0.4 }, 2.8)
            .to('.journey-evidence', { autoAlpha: 1, duration: 0.15 }, 2.9)
            .to('.journey-evidence-card', { autoAlpha: 1, x: 0, stagger: 0.1, duration: 0.4 }, 2.95)
            .to(progress[3], { backgroundColor: '#9A85F5', duration: 0.1 }, 2.9)

            .to(copy[3], { autoAlpha: 0, y: -12, duration: 0.35 }, 3.7)
            .to(copy[4], { autoAlpha: 1, y: 0, duration: 0.4 }, 3.8)
            .to('.journey-guidance', { autoAlpha: 1, y: 0, scale: 1, duration: 0.45 }, 3.9)
            .to(progress[4], { backgroundColor: '#9A85F5', duration: 0.1 }, 3.9)

            .to(copy[4], { autoAlpha: 0, y: -12, duration: 0.35 }, 4.6)
            .to(copy[5], { autoAlpha: 1, y: 0, duration: 0.4 }, 4.7)
            .to('.journey-overlay', { autoAlpha: 1, y: 0, scale: 1, duration: 0.5 }, 4.8)
            .to('.journey-env', { filter: 'brightness(0.55)', duration: 0.4 }, 4.8)
            .to(progress[5], { backgroundColor: '#9A85F5', duration: 0.1 }, 4.8);
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      id="interview-journey"
      className="relative bg-[#070B1C] text-white"
      aria-labelledby="interview-journey-heading"
    >
      <div className="journey-stage relative min-h-[100svh] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 70% 40%, rgba(107,79,224,0.22), transparent 70%)',
          }}
        />

        <div className="relative mx-auto grid min-h-[100svh] max-w-[1280px] items-center gap-10 px-5 py-16 min-[700px]:px-12 min-[900px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] min-[900px]:py-20">
          <div className="relative min-h-[220px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A85F5]">
              02 / See the Copilot in context
            </p>
            <h2 id="interview-journey-heading" className="sr-only">
              How VEYRA assists during a live interview
            </h2>
            {SCENES.map((scene) => (
              <div
                key={scene.id}
                className="journey-copy"
              >
                <p className="mt-5 font-mono text-[13px] font-semibold tracking-[0.2em] text-[#6B7694]">
                  {scene.num}
                </p>
                <p className="mt-3 max-w-[420px] text-[32px] font-bold leading-[1.12] tracking-tight min-[900px]:text-[40px]">
                  {scene.title}
                </p>
                <p className="mt-4 max-w-[440px] text-[15px] leading-7 text-[#C5CBDA]">
                  {scene.body}
                </p>
              </div>
            ))}

            <ol className="mt-8 hidden gap-2 min-[900px]:flex" aria-hidden="true">
              {SCENES.map((scene) => (
                <li
                  key={scene.id}
                  className="journey-tick h-1 flex-1 rounded-full bg-white/15"
                />
              ))}
            </ol>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-white/10 bg-[#10172F] shadow-[0_40px_80px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9AA1B8]">
                  INTERVIEW PREVIEW · illustrative
                </span>
                <span className="text-[10px] text-[#6B7694]">Interview in progress</span>
              </div>
              <div className="relative h-[calc(100%-36px)]">
                <VideoTiles />
                <QuestionCard />
                <IntentChips />
                <EvidenceStack />
                <GuidanceCard />
                <OverlayDock />
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-5 text-[#8B93A8]">
              Illustrative product walkthrough. The people and conversation are staged; this page does not access your camera, microphone or meeting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  Braces,
  Check,
  Eye,
  FileText,
  Globe,
  LayoutGrid,
  Mic,
  MicOff,
  Monitor,
  Pause,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  ChapterLabel,
  ProductFrame,
  StatusChip,
} from '@/components/marketing/product/chrome';
import {
  DesktopStage,
  type DesktopContext,
} from '@/components/marketing/product/desktop-stage';
import {
  CopilotOverlay,
  type OverlayState,
} from '@/components/marketing/product/copilot-overlay';
import {
  ClipLine,
  ScrollReveal,
  StaggerCard,
  StaggerGrid,
} from '@/components/marketing/motion-primitives';
import { MOTION } from '@/lib/motion';

const OVERLAY_STATES: {
  id: OverlayState;
  label: string;
  chip: string;
  micOn: boolean;
  screenOn: boolean;
  summary: string;
  detail: string;
}[] = [
  {
    id: 'idle',
    label: 'Ready',
    chip: 'Capture off',
    micOn: false,
    screenOn: false,
    summary: 'Starts quiet with capture disabled.',
    detail:
      'VEYRA opens above your desktop without enabling microphone or screen capture. Type or paste a prompt whenever you choose.',
  },
  {
    id: 'listening',
    label: 'Listening',
    chip: 'Active mic',
    micOn: true,
    screenOn: false,
    summary: 'Live speech signal stays clearly marked.',
    detail:
      'Audio activity updates in the overlay header while incoming interview prompts are transcribed in real time.',
  },
  {
    id: 'thinking',
    label: 'Thinking',
    chip: 'Context match',
    micOn: true,
    screenOn: true,
    summary: 'Matches candidate evidence before drafting.',
    detail:
      'VEYRA scans only the CVs, role notes, STAR stories, and permitted screen region attached to the active session.',
  },
  {
    id: 'answer',
    label: 'Guidance',
    chip: 'Grounded brief',
    micOn: false,
    screenOn: false,
    summary: 'Compact, scannable cues in one frame.',
    detail:
      'Responses keep a clear visual boundary between your stored facts and generated phrasing—never hiding the interview behind full-screen popups.',
  },
  {
    id: 'paused',
    label: 'Paused',
    chip: 'Paused cleanly',
    micOn: false,
    screenOn: false,
    summary: 'Instant pause halts input while keeping notes.',
    detail:
      'Pause stops new capture immediately while keeping your session notes and prior suggestions visible on screen.',
  },
];

const CONTEXT_TABS: { id: DesktopContext; label: string; icon: typeof Video }[] = [
  { id: 'video', label: 'Video call', icon: Video },
  { id: 'code', label: 'Code editor', icon: Braces },
  { id: 'browser', label: 'Browser task', icon: Globe },
  { id: 'design', label: 'Portfolio', icon: LayoutGrid },
];

const WORKFLOW_BEATS = [
  {
    step: '01',
    title: 'Stays visible above your workspace',
    subtitle: 'Transparent always-on-top framing',
    body: 'Instead of injecting scripts into meeting tabs, Live Copilot runs as an independent Electron window that moves smoothly between desktop environments.',
    evidence: ['Explicit status indicator', 'Draggable compact frame', 'No meeting-bot intrusion'],
    state: 'idle' as OverlayState,
  },
  {
    step: '02',
    title: 'Capture begins only when you toggle it',
    subtitle: 'Permission-first audio & optional screen crop',
    body: 'Microphone and screen permissions start inactive on launch. Live waveform meters appear only when audio is running.',
    evidence: ['Mic off on launch', 'Pause & Resume in one key', 'Clear error fallback if offline'],
    state: 'listening' as OverlayState,
  },
  {
    step: '03',
    title: 'Retrieves grounded evidence first',
    subtitle: 'Candidate stories separated from AI phrasing',
    body: 'Before drafting guidance, VEYRA checks attached CVs, project summaries, and role briefs so bullet points reflect what you actually shipped.',
    evidence: ['Local SQLite evidence index', 'Distinct source labels', 'Supports Cloud, BYOK & Local'],
    state: 'thinking' as OverlayState,
  },
  {
    step: '04',
    title: 'Streams compact notes you can glance at',
    subtitle: 'Never expands unpredictably over calls',
    body: 'Designed for stressful moments: concise headings, concrete metrics, and fast follow-up refinements without wall-of-text jitter.',
    evidence: ['Compact overlay lock', 'Instant clear or copy', 'Follow-up prompt bar'],
    state: 'answer' as OverlayState,
  },
];

const CONTROL_ROWS = [
  {
    surface: 'Capture state',
    behaviour: 'Microphone & screen start off; active state persists visibly in header pill.',
  },
  {
    surface: 'Overlay footprint',
    behaviour: 'Compact vertical bounds stay predictable across state switches and answers.',
  },
  {
    surface: 'Privacy boundary',
    behaviour: 'Visible window — never claims invisible screen-share hiding across calls.',
  },
  {
    surface: 'Response origin',
    behaviour: 'Distinguishes uploaded candidate evidence from live model-drafted cues.',
  },
  {
    surface: 'Session lifecycle',
    behaviour: 'Instant pause, manual ask without capture, and clean session end/reset.',
  },
];

export function LiveCopilotWorkbench() {
  const reduceMotion = Boolean(useReducedMotion());
  const [stateId, setStateId] = useState<OverlayState>('answer');
  const [desktopContext, setDesktopContext] = useState<DesktopContext>('video');
  const [activeBeat, setActiveBeat] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 24 });

  const currentState =
    OVERLAY_STATES.find((item) => item.id === stateId) ?? OVERLAY_STATES[3]!;
  const beat = WORKFLOW_BEATS[activeBeat] ?? WORKFLOW_BEATS[0]!;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 6);
    rotateX.set(py * -5);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <>
      {/* Interactive Hero */}
      <section className="relative overflow-hidden bg-[#FBFAFF] pb-14 pt-24 sm:pt-28 min-[900px]:pb-20 min-[900px]:pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(107,79,224,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(107,79,224,0.06) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
              WebkitMaskImage:
                'radial-gradient(ellipse 82% 72% at 62% 20%, #000 10%, transparent 76%)',
              maskImage:
                'radial-gradient(ellipse 82% 72% at 62% 20%, #000 10%, transparent 76%)',
            }}
          />
          <div className="absolute left-1/2 top-[-260px] h-[520px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.12),transparent_68%)]" />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
          <div className="grid items-center gap-12 min-[1024px]:grid-cols-12 min-[1024px]:gap-10">
            <div className="min-[1024px]:col-span-5">
              <ChapterLabel>Live Copilot / Overlay workbench</ChapterLabel>
              <h1 className="mt-4 text-[38px] font-bold leading-[1.04] tracking-[-0.035em] text-[#0F1B3D] min-[700px]:text-[52px]">
                <ClipLine delay={0.04}>Calm help</ClipLine>
                <ClipLine delay={0.11}>while the question</ClipLine>
                <ClipLine delay={0.18}>
                  <span className="text-[#6B4FE0]">is still open.</span>
                </ClipLine>
              </h1>

              <p className="mt-5 max-w-[490px] text-[16px] leading-[1.7] text-[#3B4766]">
                A compact, always-on-top Desktop overlay designed for real conversations. Audio
                and screen capture begin off, state transitions stay explicit, and guidance draws
                from your own preparation first.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full bg-[#6B4FE0] text-white hover:bg-[#5638C4]">
                  <Link href="/download">
                    Download VEYRA Desktop <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full border-[#D8DDEA] bg-white text-[#0F1B3D] hover:border-[#6B4FE0] hover:text-[#5638C4]"
                >
                  <Link href="/how-it-works">See full workflow</Link>
                </Button>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-[#E4E7F0] pt-5 text-[11px] font-medium text-[#3B4766]">
                <span className="inline-flex items-center gap-1.5">
                  <MicOff className="h-3.5 w-3.5 text-[#6B4FE0]" aria-hidden="true" />
                  Mic off by default
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-3.5 w-3.5 text-[#6B4FE0]" aria-hidden="true" />
                  Visible overlay
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1F8A5B]" aria-hidden="true" />
                  User-triggered
                </span>
              </div>
            </div>

            <div className="min-[1024px]:col-span-7">
              <div className="rounded-[22px] border border-[#DDE1EE] bg-white/90 p-3 shadow-[0_26px_70px_rgba(15,27,61,0.12)] backdrop-blur-sm min-[700px]:p-4">
                {/* Control Toolbar */}
                <div className="mb-3 flex flex-col gap-2 border-b border-[#EEF0F6] pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div
                      role="group"
                      aria-label="Inspect overlay state"
                      className="flex flex-wrap items-center gap-1"
                    >
                      {OVERLAY_STATES.map((item) => {
                        const active = item.id === stateId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setStateId(item.id)}
                            className={[
                              'relative whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]',
                              active
                                ? 'text-white'
                                : 'border border-[#E4E7F0] bg-[#F7F8FC] text-[#3B4766] hover:border-[#6B4FE0]/40 hover:text-[#0F1B3D]',
                            ].join(' ')}
                          >
                            {active && (
                              <motion.span
                                layoutId="lc-hero-state"
                                transition={
                                  reduceMotion
                                    ? { duration: 0 }
                                    : { type: 'spring', stiffness: 420, damping: 32 }
                                }
                                className="absolute inset-0 rounded-full bg-[#6B4FE0]"
                                aria-hidden="true"
                              />
                            )}
                            <span className="relative z-10">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div
                      role="group"
                      aria-label="Desktop background window"
                      className="flex flex-wrap items-center gap-1"
                    >
                      {CONTEXT_TABS.map(({ id, label, icon: Icon }) => {
                        const active = id === desktopContext;
                        return (
                          <button
                            key={id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setDesktopContext(id)}
                            className={[
                              'inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]',
                              active
                                ? 'bg-[#F5F2FF] text-[#5638C4]'
                                : 'text-[#6B7694] hover:bg-[#F7F8FC] hover:text-[#0F1B3D]',
                            ].join(' ')}
                          >
                            <Icon className="h-3 w-3" aria-hidden="true" />
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Tilted Desktop Stage with Live Overlay */}
                <div
                  ref={stageRef}
                  onPointerMove={handlePointerMove}
                  onPointerLeave={resetTilt}
                  style={{ perspective: 1200 }}
                >
                  <motion.div
                    style={reduceMotion ? undefined : { rotateX, rotateY }}
                    className="transform-gpu"
                  >
                    <DesktopStage
                      context={desktopContext}
                      label={`Illustrative state: ${currentState.label} · no live capture on website`}
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${stateId}-${desktopContext}`}
                          initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={reduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.985 }}
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { duration: MOTION.duration.base, ease: MOTION.ease.out }
                          }
                        >
                          <CopilotOverlay
                            state={currentState.id}
                            micOn={currentState.micOn}
                            screenOn={currentState.screenOn}
                            mode={desktopContext === 'code' ? 'Coding' : 'Behavioural'}
                            compact
                          />
                        </motion.div>
                      </AnimatePresence>
                    </DesktopStage>
                  </motion.div>
                </div>

                {/* Active State Description Bar */}
                <div className="mt-3 flex flex-col gap-2 rounded-[12px] border border-[#EEF0F6] bg-[#F7F8FC] px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <StatusChip
                        tone={
                          stateId === 'listening'
                            ? 'active'
                            : stateId === 'paused'
                              ? 'paused'
                              : 'ai'
                        }
                      >
                        {currentState.chip}
                      </StatusChip>
                      <p className="truncate text-[12px] font-semibold text-[#0F1B3D]">
                        {currentState.summary}
                      </p>
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-[#6B7694]">{currentState.detail}</p>
                  </div>
                  <div className="shrink-0 pl-1" aria-hidden="true">
                    <div className="flex h-6 items-end gap-1">
                      {[0.38, 0.72, 0.54, 0.94, 0.62, 0.84, 0.45, 0.76, 0.58, 0.36].map(
                        (ratio, index) => (
                          <span
                            key={index}
                            style={{
                              height: `${Math.round((stateId === 'listening' ? ratio : 0.24) * 24)}px`,
                              transitionDelay: `${index * 24}ms`,
                            }}
                            className={[
                              'w-1 rounded-full transition-all duration-300',
                              stateId === 'listening'
                                ? 'bg-[#1F8A5B]'
                                : stateId === 'paused'
                                  ? 'bg-[#B45309]/55'
                                  : 'bg-[#6B4FE0]/35',
                            ].join(' ')}
                          />
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Step Session Flow */}
      <section className="border-t border-[#EEF0F6] bg-white py-16 min-[900px]:py-24">
        <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
          <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
            <div className="min-[900px]:col-span-7">
              <ChapterLabel>01 / How a session flows</ChapterLabel>
              <h2 className="mt-4 max-w-[660px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[42px]">
                Built for calm handoffs between listening, evidence and output.
              </h2>
            </div>
            <p className="max-w-[440px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
              Select each phase to inspect what Live Copilot displays and what remains explicitly off
              until you confirm.
            </p>
          </div>

          <div className="mt-10 grid gap-6 min-[960px]:grid-cols-12">
            <div className="space-y-2.5 min-[960px]:col-span-5">
              {WORKFLOW_BEATS.map((item, idx) => {
                const selected = idx === activeBeat;
                return (
                  <button
                    key={item.step}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveBeat(idx)}
                    className={[
                      'w-full rounded-[14px] border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]',
                      selected
                        ? 'border-[#6B4FE0]/35 bg-[#F5F2FF]/75 shadow-[0_10px_28px_rgba(107,79,224,0.08)]'
                        : 'border-[#E4E7F0] bg-[#FBFAFF] hover:border-[#C6BDFB] hover:bg-white',
                    ].join(' ')}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B4FE0]">
                        Step {item.step}
                      </span>
                      <span className="text-[11px] font-medium text-[#6B7694]">{item.subtitle}</span>
                    </div>
                    <p className="mt-1.5 text-[15px] font-semibold text-[#0F1B3D]">{item.title}</p>
                  </button>
                );
              })}
            </div>

            <div className="min-[960px]:col-span-7">
              <ProductFrame
                label={`Stage ${beat.step} · ${beat.subtitle}`}
                right={<StatusChip tone="ai">Interactive preview</StatusChip>}
              >
                <div className="p-6 min-[700px]:p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={beat.step}
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: MOTION.duration.base, ease: MOTION.ease.out }
                      }
                    >
                      <h3 className="text-[22px] font-bold tracking-tight text-[#0F1B3D]">
                        {beat.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.7] text-[#3B4766]">{beat.body}</p>

                      <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                        {beat.evidence.map((bullet) => (
                          <div
                            key={bullet}
                            className="flex items-start gap-2 rounded-[10px] border border-[#E4E7F0] bg-[#F7F8FC] px-3 py-2.5"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F8A5B]"
                              aria-hidden="true"
                            />
                            <span className="text-[11px] font-medium leading-4 text-[#0F1B3D]">
                              {bullet}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 flex justify-center rounded-[14px] border border-[#EEF0F6] bg-[#F7F8FC] p-4">
                        <CopilotOverlay
                          state={beat.state}
                          micOn={beat.state === 'listening' || beat.state === 'thinking'}
                          screenOn={beat.state === 'thinking'}
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </ProductFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Halftone Guardrail Matrix */}
      <section className="veyra-halftone-dark relative overflow-hidden bg-[#0B1330] py-16 text-white min-[900px]:py-24">
        <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
          <ScrollReveal>
            <ChapterLabel light>02 / Operator guardrails</ChapterLabel>
            <div className="mt-4 flex flex-col justify-between gap-5 min-[900px]:flex-row min-[900px]:items-end">
              <h2 className="max-w-[660px] text-balance text-[30px] font-bold leading-[1.08] tracking-[-0.03em] text-white min-[700px]:text-[42px]">
                Visible rules. No hidden behaviour.
              </h2>
              <p className="max-w-[440px] text-[14px] leading-[1.7] text-slate-300">
                Live Copilot never injects scripts into browser calls or masks capture indicators.
                You stay in control of every signal.
              </p>
            </div>
          </ScrollReveal>

          <StaggerGrid className="mt-10 grid gap-3 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-5">
            {CONTROL_ROWS.map((row) => (
              <StaggerCard
                key={row.surface}
                className="rounded-[14px] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition-colors hover:border-[#9A85F5]/45 hover:bg-white/[0.06]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B9A9FF]">
                  {row.surface}
                </p>
                <p className="mt-2.5 text-[13px] leading-6 text-slate-200">{row.behaviour}</p>
              </StaggerCard>
            ))}
          </StaggerGrid>

          <div className="mt-8 grid gap-4 min-[700px]:grid-cols-3">
            {[
              {
                icon: Mic,
                title: 'Manual fallback always available',
                body: 'Paste or type questions whenever voice capture is paused or unavailable.',
              },
              {
                icon: FileText,
                title: 'Evidence-first context',
                body: 'Attach CVs, projects, and STAR notes locally so answers stay accurate to you.',
              },
              {
                icon: Pause,
                title: 'No subscription needed to inspect',
                body: 'Install VEYRA Desktop and explore local prep & BYOK options directly.',
              },
            ].map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-[14px] border border-white/10 bg-[#111A3D]/80 p-4"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#6B4FE0]/20 text-[#B9A9FF]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[14px] font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-[12px] leading-5 text-slate-300">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

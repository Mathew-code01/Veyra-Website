import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Braces,
  BriefcaseBusiness,
  CircleCheck,
  FileText,
  LayoutGrid,
  MessagesSquare,
  Mic,
  MonitorPlay,
  Network,
  PenLine,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { ClipLine, ScrollReveal } from '@/components/marketing/motion-primitives';
import { ChapterLabel } from '@/components/marketing/product/chrome';

export const metadata: Metadata = {
  title: 'Use cases',
  description:
    'See how VEYRA supports behavioural, technical, coding, system design, business, communication, design and video interview preparation.',
};

const interviewModes = [
  {
    icon: MessagesSquare,
    title: 'Behavioural interviews',
    summary:
      'Build clear STAR stories from real projects, then rehearse the follow-ups a hiring manager is likely to ask.',
    preparation: 'STAR structure · evidence prompts',
    live: 'Question tracking · grounded prompts',
  },
  {
    icon: Braces,
    title: 'Technical interviews',
    summary:
      'Rehearse explanations of trade-offs, debugging decisions and the reasoning behind systems you have actually built.',
    preparation: 'Topic drills · project evidence',
    live: 'Manual question input · follow-ups',
  },
  {
    icon: FileText,
    title: 'Coding interviews',
    summary:
      'Talk through an approach while you work, with your own notes and prior projects available as context.',
    preparation: 'Approach framing · complexity notes',
    live: 'Capture depends on session setup',
  },
  {
    icon: Network,
    title: 'System design',
    summary:
      'Practise requirements, component boundaries, scaling and reliability without losing the thread of your own decisions.',
    preparation: 'Structured prompts · trade-off notes',
    live: 'Context-aware guidance where supported',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Business and case interviews',
    summary:
      'Work through ambiguous business problems with a repeatable structure and your own examples close at hand.',
    preparation: 'Case frameworks · evidence library',
    live: 'Manual notes · supported guidance',
  },
  {
    icon: PenLine,
    title: 'Communication and writing',
    summary:
      'Prepare concise explanations and written responses, then review whether they are specific, honest and easy to follow.',
    preparation: 'Draft review · clarity prompts',
    live: 'Text-first workflow',
  },
  {
    icon: LayoutGrid,
    title: 'Design and portfolio',
    summary:
      'Rehearse how you present decisions, constraints and outcomes in a portfolio review or design critique.',
    preparation: 'Portfolio stories · project notes',
    live: 'Screen context varies by build',
  },
  {
    icon: MonitorPlay,
    title: 'Video and presentations',
    summary:
      'Practise pacing and structure for recorded interviews, panel presentations and live video rounds.',
    preparation: 'Run-throughs · structured feedback',
    live: 'Overlay visibility is OS dependent',
  },
] as const;

const workflow = [
  {
    step: '01',
    title: 'Bring the real context',
    body: 'Add only the CV, projects and role notes you want considered. VEYRA keeps candidate evidence distinct from AI suggestions.',
    icon: FileText,
  },
  {
    step: '02',
    title: 'Rehearse the round',
    body: 'Use Practice Studio where your build supports it to structure an answer, review feedback and tighten the story.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Enter the session deliberately',
    body: 'Start capture only when you choose. Microphone and screen states stay visible, with pause and stop controls.',
    icon: Mic,
  },
  {
    step: '04',
    title: 'Check the evidence',
    body: 'Guidance is labelled and grounded in the context you confirmed. You decide what to use and how to say it.',
    icon: ShieldCheck,
  },
] as const;

export default function UseCasesPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header />
      <main>
        <section className="relative overflow-hidden bg-[#FBFAFF] pb-16 pt-24 sm:pt-28 min-[900px]:pb-24 min-[900px]:pt-32">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(107,79,224,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(107,79,224,0.06) 1px, transparent 1px)',
                backgroundSize: '72px 72px',
                WebkitMaskImage:
                  'radial-gradient(ellipse 80% 70% at 50% 8%, #000 8%, transparent 76%)',
                maskImage:
                  'radial-gradient(ellipse 80% 70% at 50% 8%, #000 8%, transparent 76%)',
              }}
            />
            <div className="absolute left-1/2 top-[-280px] h-[560px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.10),transparent_70%)]" />
          </div>

          <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
            <div className="grid items-center gap-12 min-[1024px]:grid-cols-12 min-[1024px]:gap-10">
              <div className="min-[1024px]:col-span-6">
                <ChapterLabel>Use cases / One product, many rounds</ChapterLabel>
                <h1 className="mt-5 max-w-[590px] text-balance text-[40px] font-bold leading-[1.05] tracking-[-0.04em] text-[#0F1B3D] min-[700px]:text-[52px] min-[1280px]:text-[60px]">
                  <ClipLine delay={0.04}>The conversation changes.</ClipLine>
                  <ClipLine delay={0.12}>
                    <span className="text-[#6B4FE0]">Your preparation can stay grounded.</span>
                  </ClipLine>
                </h1>
                <p className="mt-5 max-w-[550px] text-[16px] leading-[1.7] text-[#3B4766] min-[700px]:text-[17px]">
                  VEYRA is built around the interview you are actually facing — not a generic
                  answer library. Bring your experience, choose the round, and keep every capture
                  decision visible.
                </p>

                <div className="mt-8 flex flex-col gap-3 min-[560px]:flex-row">
                  <Link href="/download" className="w-full min-[560px]:w-auto">
                    <Button
                      size="lg"
                      className="h-12 w-full bg-[#6B4FE0] px-6 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(107,79,224,0.26)] hover:-translate-y-0.5 hover:bg-[#5638C4] min-[560px]:w-auto"
                    >
                      Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/features" className="w-full min-[560px]:w-auto">
                    <Button
                      variant="outline"
                      size="lg"
                      className="h-12 w-full border-[#D8DDEA] bg-white px-6 text-[15px] font-semibold text-[#0F1B3D] hover:border-[#6B4FE0] hover:text-[#5638C4] min-[560px]:w-auto"
                    >
                      Explore capabilities
                    </Button>
                  </Link>
                </div>

                <dl className="mt-9 grid max-w-[500px] grid-cols-3 gap-4 border-t border-[#E4E7F0] pt-5">
                  {[
                    ['08', 'interview modes'],
                    ['01', 'workspace'],
                    ['0', 'capture by default'],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <dt className="text-[22px] font-bold tracking-tight text-[#0F1B3D]">{value}</dt>
                      <dd className="mt-1 text-[11px] font-medium leading-4 text-[#6B7694]">{label}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="relative min-[1024px]:col-span-6">
                <div className="relative mx-auto w-full max-w-[640px]">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-5 rounded-[28px] bg-[radial-gradient(ellipse_at_60%_20%,rgba(107,79,224,0.18),transparent_66%)] blur-2xl"
                  />
                  <div className="relative overflow-hidden rounded-[20px] border border-[#DDE1EC] bg-white shadow-[0_30px_80px_rgba(15,27,61,0.16)]">
                    <div className="flex items-center justify-between gap-3 border-b border-[#E4E7F0] bg-[#F7F8FC] px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <span aria-hidden="true" className="flex gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                          <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                          <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                          VEYRA Desktop · live workspace
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6B4FE0]/20 bg-[#F5F2FF] px-2.5 py-1 text-[9px] font-semibold text-[#5638C4]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#6B4FE0]" aria-hidden="true" />
                        Captured UI
                      </span>
                    </div>
                    <Image
                      src="/images/desktop/live-workspace.png"
                      alt="Captured VEYRA Desktop live copilot workspace with session state, transcript, grounded guidance and evidence provenance"
                      width={1440}
                      height={960}
                      priority
                      unoptimized
                      className="h-auto w-full"
                    />
                  </div>

                  <div className="absolute -bottom-5 right-4 flex max-w-[270px] items-start gap-3 rounded-xl border border-[#E4E7F0] bg-white p-3.5 shadow-[0_16px_38px_rgba(15,27,61,0.16)] min-[560px]:right-6">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#F5F2FF] text-[#5638C4]">
                      <CircleCheck aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold text-[#0F1B3D]">
                        Evidence stays labelled
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-4 text-[#6B7694]">
                        Candidate context and AI suggestions remain separate.
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="modes-title" className="bg-white py-16 min-[900px]:py-24">
          <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
            <div className="grid gap-6 border-b border-[#E4E7F0] pb-8 min-[900px]:grid-cols-[0.9fr_1.1fr] min-[900px]:items-end">
              <div>
                <ChapterLabel>Interview modes</ChapterLabel>
                <h2
                  id="modes-title"
                  className="mt-4 max-w-[560px] text-[32px] font-bold leading-[1.1] tracking-[-0.035em] text-[#0F1B3D] min-[700px]:text-[44px]"
                >
                  One workspace for the rounds that matter.
                </h2>
              </div>
              <p className="max-w-[520px] text-sm leading-6 text-[#596580] min-[900px]:justify-self-end">
                Preparation is available in the desktop workspace where the build supports it. Live
                guidance depends on the session, provider, permissions and mode you configure.
              </p>
            </div>

            <ScrollReveal className="divide-y divide-[#E4E7F0]">
              {interviewModes.map((mode, index) => {
                const Icon = mode.icon;
                return (
                  <article
                    key={mode.title}
                    className="group grid gap-5 py-8 transition-colors min-[860px]:grid-cols-[64px_1.1fr_1fr] min-[860px]:items-start min-[860px]:gap-8"
                  >
                    <div className="flex items-center gap-3 min-[860px]:block">
                      <span className="text-[11px] font-semibold tabular-nums tracking-[0.12em] text-[#9AA1B8]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="grid h-10 w-10 place-items-center rounded-[10px] border border-[#E4E7F0] bg-[#F7F8FC] text-[#5638C4] transition-colors group-hover:border-[#C8BDFB] group-hover:bg-[#F5F2FF] min-[860px]:mt-4">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-[#0F1B3D]">
                        {mode.title}
                      </h3>
                      <p className="mt-2 max-w-[560px] text-sm leading-6 text-[#596580]">
                        {mode.summary}
                      </p>
                    </div>
                    <dl className="grid gap-2 rounded-[12px] border border-[#E4E7F0] bg-[#FBFAFF] p-4 text-xs leading-5">
                      <div className="flex gap-2">
                        <dt className="w-[86px] shrink-0 font-semibold text-[#3B4766]">
                          Preparation
                        </dt>
                        <dd className="text-[#6B7694]">{mode.preparation}</dd>
                      </div>
                      <div className="flex gap-2 border-t border-[#E4E7F0] pt-2">
                        <dt className="w-[86px] shrink-0 font-semibold text-[#3B4766]">
                          Live support
                        </dt>
                        <dd className="text-[#6B7694]">{mode.live}</dd>
                      </div>
                    </dl>
                  </article>
                );
              })}
            </ScrollReveal>

            <p className="mt-6 text-xs leading-5 text-[#6B7694]">
              Availability is not a guarantee for every build or device. Check the Download page for
              published installers and verify permissions and provider settings in Desktop before an
              interview.
            </p>
          </div>
        </section>

        <section aria-labelledby="workflow-title" className="bg-[#F7F8FC] py-16 min-[900px]:py-24">
          <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
            <div className="max-w-[620px]">
              <ChapterLabel>The workflow</ChapterLabel>
              <h2
                id="workflow-title"
                className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.035em] text-[#0F1B3D] min-[700px]:text-[44px]"
              >
                Preparation and live support stay separate.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#596580]">
                That separation is the point. VEYRA helps you do the work before the conversation,
                then keeps the live session explicit and controllable.
              </p>
            </div>

            <div className="mt-10 grid gap-px overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-[#E4E7F0] min-[760px]:grid-cols-2 min-[1100px]:grid-cols-4">
              {workflow.map(({ step, title, body, icon: Icon }) => (
                <article key={step} className="bg-white p-6 min-[900px]:p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-[#F5F2FF] text-[#5638C4]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-semibold tracking-[0.16em] text-[#9AA1B8]">
                      {step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-[#0F1B3D]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#596580]">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 min-[900px]:py-20">
          <div className="mx-auto max-w-[1120px] px-5 min-[700px]:px-12">
            <div className="flex flex-col gap-6 rounded-[20px] border border-[#D6CBFF] bg-[#F5F2FF] p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5638C4]">
                  Start with your context
                </p>
                <h2 className="mt-2 max-w-xl text-2xl font-bold tracking-tight text-[#0F1B3D] sm:text-3xl">
                  Prepare for the round you actually have.
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[#596580]">
                  Install VEYRA Desktop, choose how AI runs, and keep every capture decision visible.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link href="/download">
                  <Button className="h-11 w-full bg-[#6B4FE0] px-5 text-sm font-semibold text-white hover:bg-[#5638C4] sm:w-auto">
                    Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/how-it-works">
                  <Button
                    variant="outline"
                    className="h-11 w-full border-[#C8BDFB] bg-white px-5 text-sm font-semibold text-[#5638C4] sm:w-auto"
                  >
                    See the walkthrough
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Code2,
  FileText,
  Layers3,
  MessageSquare,
  Mic2,
  Sparkles,
  Target,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal, StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';
import { SectionHeading } from '@/components/marketing/section-heading';

const SCENARIOS = [
  {
    badge: 'Engineering',
    title: 'Technical & Coding Rounds',
    description:
      'Break down algorithmic prompts, discuss time and space complexity, and review edge cases alongside your real project history.',
    tag: 'Coding Mode · Complexity View',
    icon: Code2,
  },
  {
    badge: 'Architecture',
    title: 'System Design Conversations',
    description:
      'Structure trade-offs around scale, caching, queues, and reliability grounded in systems you have actually built.',
    tag: 'System Design · Context Grounded',
    icon: Layers3,
  },
  {
    badge: 'Behavioural',
    title: 'STAR Story Preparation',
    description:
      'Practice Situation, Task, Action, and Result narratives in Practice Studio so your real examples stay sharp under pressure.',
    tag: 'Practice Studio · STAR Stories',
    icon: MessageSquare,
  },
  {
    badge: 'Data & Product',
    title: 'Analytics & Case Studies',
    description:
      'Rehearse structured problem-solving, metric definitions, and stakeholder trade-offs with your CV and domain context attached.',
    tag: 'Case Study · Role Context',
    icon: BarChart3,
  },
];

const LIFECYCLE_STEPS = [
  {
    num: '01',
    icon: FileText,
    title: 'Candidate Context',
    body: 'Import your CV, projects, and job notes. You decide what is included and confirmed.',
    previewLabel: 'CV & Notes · Local Library',
  },
  {
    num: '02',
    icon: Briefcase,
    title: 'AI Mode Choice',
    body: 'Pick Subscription, Credits, BYOK, or Local AI — never locked into one billing path.',
    previewLabel: 'Cloud · BYOK · Local',
  },
  {
    num: '03',
    icon: Mic2,
    title: 'Live Copilot',
    body: 'Start capture only when ready. Visible status and optional labelled suggestions.',
    previewLabel: 'Mic off until Start',
  },
  {
    num: '04',
    icon: Target,
    title: 'Practice Studio',
    body: 'Rehearse Behavioural, Technical, or Mixed rounds at Warm-up, Standard, or Challenging.',
    previewLabel: 'Structured rehearsal',
  },
  {
    num: '05',
    icon: Sparkles,
    title: 'Session Review',
    body: 'Review past sessions, transcript history, and targeted improvements after you finish.',
    previewLabel: 'History & Analytics',
  },
];

export function WorkflowLifecycleSection() {
  return (
    <>
      {/* Section 5: Use-Case Scenarios */}
      <section className="bg-[#F7F8FC] py-16 min-[900px]:py-24">
        <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
          <ScrollReveal>
            <SectionHeading
              eyebrow="05 / Use cases"
              align="center"
              title={
                <>
                  Built For <span className="text-veyra-indigo">Real Conversations</span>
                </>
              }
              description="From technical screens to behavioural storytelling, VEYRA adapts to your role and keeps your verified experience front and center."
            />
          </ScrollReveal>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SCENARIOS.map(({ badge, title, description, tag, icon: Icon }) => (
              <StaggerCard key={title}>
                <article className="flex h-full flex-col justify-between rounded-[16px] border border-[#E4E7F0] bg-white p-6 shadow-[0_8px_24px_rgba(15,27,61,0.05)] transition-shadow hover:shadow-[0_14px_34px_rgba(15,27,61,0.09)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#F5F2FF] px-3 py-1 text-xs font-semibold text-[#5638C4]">
                        {badge}
                      </span>
                      <Icon aria-hidden="true" className="h-5 w-5 text-[#6B4FE0]" />
                    </div>
                    <h3 className="mt-5 text-[18px] font-semibold text-[#0F1B3D]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#3B4766]">{description}</p>
                  </div>
                  <p className="mt-5 border-t border-[#E4E7F0] pt-3 text-xs font-medium text-[#6B7694]">
                    {tag}
                  </p>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Section 6: Before, During, And After The Interview (5-step lifecycle) */}
      <section className="bg-white py-16 min-[900px]:py-24">
        <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
          <ScrollReveal>
            <SectionHeading
              eyebrow="06 / The lifecycle"
              align="center"
              title={
                <>
                  Before, During, <span className="text-veyra-indigo">And After</span> The Interview.
                </>
              }
              description="VEYRA Desktop keeps your preparation, live session controls, and post-session review in one structured workflow."
            />
          </ScrollReveal>

          <div className="relative mt-4 hidden h-px lg:block" aria-hidden="true">
            <svg className="absolute inset-x-8 top-0 h-px w-[calc(100%-4rem)] overflow-visible" preserveAspectRatio="none">
              <line
                x1="0"
                y1="0"
                x2="100%"
                y2="0"
                pathLength={1}
                className="veyra-lifecycle-line"
                stroke="#6B4FE0"
                strokeWidth="2"
              />
            </svg>
          </div>
          <StaggerGrid className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {LIFECYCLE_STEPS.map(({ num, icon: Icon, title, body, previewLabel }) => (
              <StaggerCard key={num}>
                <article className="flex h-full flex-col rounded-[16px] border border-[#E4E7F0] bg-[#F7F8FC] p-5 transition-colors hover:border-[#6B4FE0]/40">
                  <div className="flex h-28 flex-col justify-between rounded-[12px] border border-[#E4E7F0] bg-white p-3.5 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F2FF] text-[#6B4FE0]">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-bold text-[#9AA1B8]">{num}</span>
                    </div>
                    <p className="truncate rounded-md bg-[#F7F8FC] px-2 py-1 text-[11px] font-medium text-[#3B4766]">
                      {previewLabel}
                    </p>
                  </div>

                  <span className="mt-4 text-xs font-semibold text-[#6B4FE0]">{num}</span>
                  <h3 className="mt-1 text-[17px] font-semibold text-[#0F1B3D]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#3B4766]">{body}</p>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>

          <ScrollReveal className="mt-10 text-center">
            <Link href="/how-it-works">
              <Button
                size="lg"
                className="h-11 rounded-[12px] bg-[#6B4FE0] px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#5638C4]"
              >
                See Full Workflow <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, FileText, Mic2, SlidersHorizontal } from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Section, Wrap } from '@/components/marketing/section';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'See how Veyra uses your candidate context, lets you choose processing, and keeps capture under your control.',
};

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Set up your context',
    body: 'Add the experience, CV, projects, and role information you want Veyra to use. You decide what is included.',
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    title: 'Choose processing',
    body: 'Veyra Desktop shows the providers and local models available for your release and device.',
  },
  {
    number: '03',
    icon: Mic2,
    title: 'Start a supported session',
    body: 'Begin capture only when you are ready. Microphone and screen capture remain under visible user control.',
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Review every suggestion',
    body: 'Use labelled suggestions as optional help. Candidate evidence stays separate from AI-generated content.',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Section hero ground="white" h={2}>
          <Wrap>
            <div className="grid items-start gap-10 min-[900px]:grid-cols-12">
              <div className="min-[900px]:col-span-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">
                  Veyra Desktop
                </p>
                <h1 className="text-balance text-[40px] font-bold leading-[48px] tracking-tight text-veyra-navy min-[900px]:text-[56px] min-[900px]:leading-[64px]">
                  From your context to a considered answer.
                </h1>
              </div>
              <div className="min-[900px]:col-span-5 min-[900px]:col-start-8">
                <p className="text-base leading-7 text-muted-foreground min-[900px]:text-lg">
                  Veyra helps you prepare and, in a supported Desktop session, surface optional guidance.
                  It does not replace your judgement or claim that an AI suggestion is verified experience.
                </p>
              </div>
            </div>
          </Wrap>
        </Section>

        <Section ground="canvas" h={2}>
          <Wrap>
            <div className="grid gap-px overflow-hidden rounded-[16px] border border-border bg-border min-[900px]:grid-cols-2">
              {steps.map((step) => (
                <article key={step.number} className="bg-white p-6 min-[700px]:p-8">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#F3F4F6] text-veyra-indigo">
                      <step.icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#9AA1B8]">{step.number}</span>
                  </div>
                  <h2 className="mt-6 text-xl font-semibold text-veyra-navy">{step.title}</h2>
                  <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">{step.body}</p>
                </article>
              ))}
            </div>
          </Wrap>
        </Section>

        <Section ground="white" h={1}>
          <Wrap>
            <div className="rounded-[16px] border border-border bg-veyra-navy px-6 py-10 text-white min-[700px]:flex min-[700px]:items-center min-[700px]:justify-between min-[700px]:px-10">
              <div>
                <h2 className="text-[28px] font-bold leading-[36px]">See the workflow in Desktop</h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200">
                  Capture, processing, and response controls live in the Desktop application.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-3 min-[700px]:mt-0 min-[700px]:flex-row">
                <Link href="/download">
                  <Button size="lg" className="w-full bg-white text-veyra-navy hover:bg-[#F5F2FF] min-[700px]:w-auto">
                    Download Desktop <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/features">
                  <Button size="lg" variant="outline" className="w-full border-white/40 text-white hover:bg-white/10 min-[700px]:w-auto">
                    Explore features
                  </Button>
                </Link>
              </div>
            </div>
          </Wrap>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Code2, Database, LayoutGrid, MessagesSquare, Network } from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Section, Wrap } from '@/components/marketing/section';

export const metadata: Metadata = {
  title: 'Use cases',
  description: 'Explore how Veyra supports technical, behavioural, and professional interview preparation.',
};

const useCases = [
  { icon: Code2, title: 'Software engineering', body: 'Prepare around code, architecture, debugging, and project decisions using your own experience.' },
  { icon: Network, title: 'System design', body: 'Work through requirements, tradeoffs, components, scaling, and reliability with your candidate context.' },
  { icon: Database, title: 'Data and analytics', body: 'Practise questions about metrics, pipelines, interpretation, and the evidence behind decisions.' },
  { icon: MessagesSquare, title: 'Behavioural interviews', body: 'Build clear STAR stories from real projects and roles without inventing details.' },
  { icon: LayoutGrid, title: 'Product and business', body: 'Prepare for product judgment, prioritisation, stakeholder communication, and case discussions.' },
];

export default function UseCasesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Section hero ground="white" h={1}>
          <Wrap>
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">Use cases</p>
              <h1 className="text-balance text-[40px] font-bold leading-[48px] tracking-tight text-veyra-navy min-[900px]:text-[56px] min-[900px]:leading-[64px]">
                Prepare for the conversation you actually have.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
                Veyra supports interview categories through candidate context and optional Desktop guidance.
                Available behaviour depends on your release and configuration.
              </p>
            </div>
          </Wrap>
        </Section>

        <Section ground="canvas" h={2}>
          <Wrap>
            <div className="grid gap-4 min-[900px]:grid-cols-2">
              {useCases.map((item, index) => (
                <article
                  key={item.title}
                  className={`rounded-[16px] border border-border bg-white p-6 min-[700px]:p-8 ${
                    index === useCases.length - 1 ? 'min-[900px]:col-span-2' : ''
                  }`}
                >
                  <item.icon aria-hidden="true" className="h-6 w-6 text-veyra-indigo" />
                  <h2 className="mt-5 text-xl font-semibold text-veyra-navy">{item.title}</h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{item.body}</p>
                </article>
              ))}
            </div>
          </Wrap>
        </Section>

        <Section ground="white" h={1}>
          <Wrap>
            <div className="flex flex-col gap-6 border-t border-border pt-10 min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between">
              <div>
                <h2 className="text-[28px] font-bold leading-[36px] text-veyra-navy">Build from real candidate context</h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                  Add only the experience you want Veyra to use, then practise or start a supported Desktop session.
                </p>
              </div>
              <Link href="/download">
                <Button size="lg" className="w-full min-[700px]:w-auto">
                  Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Wrap>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

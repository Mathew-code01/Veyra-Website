import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, FileText, Mic, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Section, Wrap } from '@/components/marketing/section';
import { FEATURES } from '@/lib/marketing-content';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Explore VEYRA Desktop capabilities: Live Copilot, Practice Studio, Candidate Context, BYOK, and Local AI.',
};

const CATEGORY_META: Record<
  string,
  {
    icon: typeof Mic;
    image: string;
    imageAlt: string;
    anchor?: string;
    caption: string;
  }
> = {
  'live-assistance': {
    icon: Mic,
    image: '/images/desktop/live-copilot-overlay.png',
    imageAlt: 'VEYRA Live Copilot overlay showing Mic off, Screen off, and manual question input',
    anchor: 'live-assistance',
    caption: 'Live Copilot overlay · Capture off by default',
  },
  preparation: {
    icon: FileText,
    image: '/images/desktop/practice-studio.png',
    imageAlt: 'VEYRA Practice Studio showing Behavioural, Technical, Case Study, and Mixed interview setup',
    anchor: 'practice-studio',
    caption: 'Practice Studio · Structured interview rehearsal',
  },
  privacy: {
    icon: Shield,
    image: '/images/desktop/documents-library.png',
    imageAlt: 'VEYRA Documents library showing local CV and document management',
    anchor: 'privacy-controls',
    caption: 'Documents & Context · Candidate-controlled',
  },
};

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header />
      <main>
        {/* Hero */}
        <Section hero ground="white" h={1}>
          <Wrap>
            <div className="grid items-center gap-10 min-[860px]:grid-cols-12">
              <div className="min-[860px]:col-span-5">
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E4E7F0] bg-[#F7F8FC] px-3.5 py-1.5 text-xs font-semibold text-[#0F1B3D]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#6B4FE0]" />
                  Core capabilities
                </p>
                <h1 className="text-balance text-[36px] font-bold leading-[1.12] tracking-tight text-[#0F1B3D] min-[860px]:text-[52px]">
                  {FEATURES.intro.split('.')[0]}.
                </h1>
                <p className="mt-5 text-[16px] leading-[1.65] text-[#3B4766]">
                  {FEATURES.intro.slice(FEATURES.intro.indexOf('.') + 1).trim()}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/download">
                    <Button className="h-11 rounded-[10px] bg-[#6B4FE0] px-5 text-sm font-semibold text-white hover:bg-[#5638C4]">
                      Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/ai-configuration">
                    <Button variant="outline" className="h-11 rounded-[10px] border-[#E4E7F0] px-5 text-sm font-semibold text-[#0F1B3D] hover:border-[#6B4FE0]">
                      AI Configuration
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="min-[860px]:col-span-7">
                <div className="overflow-hidden rounded-[18px] border border-[#E4E7F0] bg-white shadow-[0_20px_50px_rgba(15,27,61,0.10)]">
                  <div className="border-b border-[#E4E7F0] bg-[#F7F8FC] px-4 py-2 text-xs font-medium text-[#6B7694]">
                    VEYRA Desktop · Overview
                  </div>
                  <Image
                    src="/images/desktop/dashboard-overview.png"
                    alt="VEYRA Desktop workspace overview"
                    width={1280}
                    height={900}
                    priority
                    unoptimized
                    className="h-auto w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </Wrap>
        </Section>

        {/* Feature Categories */}
        {FEATURES.categories.map((category, idx) => {
          const meta = CATEGORY_META[category.id] ?? CATEGORY_META['live-assistance']!;
          const Icon = meta.icon;
          const isEven = idx % 2 === 0;
          return (
            <Section
              key={category.id}
              id={meta.anchor}
              ground={isEven ? 'canvas' : 'white'}
              h={1}
            >
              <Wrap>
                <div id={meta.anchor} className="grid items-center gap-10 min-[860px]:grid-cols-12">
                  <div className={`min-[860px]:col-span-5 ${!isEven ? 'min-[860px]:order-2' : ''}`}>
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#F5F2FF] text-[#6B4FE0]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <h2 className="text-[28px] font-bold leading-[1.2] tracking-tight text-[#0F1B3D] min-[860px]:text-[36px]">
                      {category.title}
                    </h2>
                    <div className="mt-6 space-y-5">
                      {category.items.map((item) => (
                        <div key={item.title} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6B4FE0]" aria-hidden="true" />
                          <div>
                            <h3 className="text-sm font-semibold text-[#0F1B3D]">{item.title}</h3>
                            <p className="mt-1 text-sm leading-6 text-[#3B4766]">{item.body}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`min-[860px]:col-span-7 ${!isEven ? 'min-[860px]:order-1' : ''}`}>
                    <div className="overflow-hidden rounded-[18px] border border-[#E4E7F0] bg-white p-3 shadow-[0_14px_36px_rgba(15,27,61,0.08)]">
                      <div className="overflow-hidden rounded-[12px] border border-[#E4E7F0] bg-[#F7F8FC]">
                        <Image
                          src={meta.image}
                          alt={meta.imageAlt}
                          width={1280}
                          height={900}
                          unoptimized
                          className="mx-auto h-auto w-full object-cover object-top"
                        />
                      </div>
                      <p className="mt-2.5 px-1 text-xs font-medium text-[#6B7694]">{meta.caption}</p>
                    </div>
                  </div>
                </div>
              </Wrap>
            </Section>
          );
        })}

        {/* Final CTA */}
        <Section ground="canvas" h={1}>
          <Wrap>
            <div className="flex flex-col items-center justify-between gap-6 rounded-[20px] bg-[#0B1330] p-8 text-center text-white min-[768px]:flex-row min-[768px]:p-12 min-[768px]:text-left">
              <div>
                <h2 className="text-[26px] font-bold leading-tight text-white min-[768px]:text-[32px]">
                  Ready to interview with confidence?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                  Download VEYRA Desktop and start preparing with your own context.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/download">
                  <Button size="lg" className="w-full rounded-[10px] bg-white px-5 font-semibold text-[#0B1330] hover:bg-[#F5F2FF] sm:w-auto">
                    Download VEYRA
                  </Button>
                </Link>
                <Link href="/how-it-works">
                  <Button size="lg" variant="outline" className="w-full rounded-[10px] border-white/30 bg-white/5 px-5 font-semibold text-white hover:bg-white/10 sm:w-auto">
                    See how it works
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

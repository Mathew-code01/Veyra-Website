import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CircleCheck,
  Cpu,
  Monitor,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { ChapterLabel } from '@/components/marketing/product/chrome';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Why VEYRA is a privacy-first desktop interview copilot built around candidate context and visible capture.',
};

const principles = [
  {
    icon: ShieldCheck,
    title: 'Capture stays visible',
    body: 'Microphone and screen access are off by default. In supported sessions the active state is shown, with pause and stop controls you can reach.',
  },
  {
    icon: UserRound,
    title: 'Context stays yours',
    body: 'Your CV, stories and role notes are the evidence. AI suggestions are labelled as suggestions and kept separate from what you confirm.',
  },
  {
    icon: Monitor,
    title: 'Desktop owns the session',
    body: 'Live capture and practice run in the Desktop app. This website handles account access, release information and the download path.',
  },
] as const;

const commitments = [
  {
    icon: Cpu,
    title: 'Your choice of AI',
    body: 'Use an eligible VEYRA cloud offer, your own provider key, or a local model on compatible hardware. The trade-offs are stated, not hidden.',
  },
  {
    icon: Sparkles,
    title: 'Preparation over performance',
    body: 'Practice Studio exists so you can structure an answer before the interview — not so the product can pretend to be You.',
  },
  {
    icon: CircleCheck,
    title: 'Honest availability',
    body: 'If a platform, asset or feature is not verified, the interface says so. A download link only appears when a real release asset is published.',
  },
] as const;

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header />
      <main>
        <section className="relative overflow-hidden border-b border-[#E4E7F0] bg-[#FBFAFF] pb-14 pt-24 sm:pt-28 min-[900px]:pb-20 min-[900px]:pt-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(107,79,224,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(107,79,224,0.055) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
              WebkitMaskImage:
                'radial-gradient(ellipse 78% 68% at 50% 0%, #000 10%, transparent 78%)',
              maskImage: 'radial-gradient(ellipse 78% 68% at 50% 0%, #000 10%, transparent 78%)',
            }}
          />
          <div className="relative mx-auto grid max-w-[1180px] gap-12 px-5 min-[700px]:px-12 min-[1000px]:grid-cols-[1.05fr_0.95fr] min-[1000px]:items-center">
            <div>
              <ChapterLabel>About / The product idea</ChapterLabel>
              <h1 className="mt-5 max-w-[620px] text-balance text-[40px] font-bold leading-[1.03] tracking-[-0.04em] min-[700px]:text-[56px]">
                Interview support should be grounded in the candidate.
              </h1>
              <p className="mt-5 max-w-[560px] text-[16px] leading-[1.7] text-[#3B4766]">
                VEYRA is a desktop-first interview system for preparation, context and optional live
                guidance. It is built around one separation: what you confirm about your experience
                stays distinct from what AI suggests.
              </p>
              <div className="mt-8 flex flex-col gap-3 min-[560px]:flex-row">
                <Link href="/features" className="w-full min-[560px]:w-auto">
                  <Button
                    size="lg"
                    className="h-12 w-full bg-[#6B4FE0] px-6 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(107,79,224,0.24)] hover:bg-[#5638C4] min-[560px]:w-auto"
                  >
                    Explore the product <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/how-it-works" className="w-full min-[560px]:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-12 w-full border-[#D8DDEA] bg-white px-6 text-[15px] font-semibold text-[#0F1B3D] hover:border-[#6B4FE0] hover:text-[#5638C4] min-[560px]:w-auto"
                  >
                    See the walkthrough
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[26px] bg-[radial-gradient(ellipse_at_50%_20%,rgba(107,79,224,0.16),transparent_68%)] blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[18px] border border-[#DDE1EC] bg-white shadow-[0_26px_66px_rgba(15,27,61,0.16)]">
                <div className="flex items-center justify-between gap-3 border-b border-[#E4E7F0] bg-[#F7F8FC] px-4 py-2.5">
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                    <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                    <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                    Privacy and permissions · captured UI
                  </span>
                </div>
                <Image
                  src="/images/desktop/settings-privacy.png"
                  alt="Captured VEYRA Desktop privacy settings showing microphone, screen and notification permissions"
                  width={1440}
                  height={960}
                  priority
                  unoptimized
                  className="h-auto w-full"
                />
              </div>
              <div className="absolute -bottom-5 left-4 flex max-w-[280px] items-start gap-3 rounded-[12px] border border-[#E4E7F0] bg-white p-3.5 shadow-[0_16px_38px_rgba(15,27,61,0.16)] min-[560px]:left-6">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#F5F2FF] text-[#5638C4]">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs font-semibold">You decide what is available</span>
                  <span className="mt-0.5 block text-[11px] leading-4 text-[#6B7694]">
                    Permissions can be changed outside a live session.
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="principles-title" className="bg-white py-14 min-[900px]:py-20">
          <div className="mx-auto max-w-[1180px] px-5 min-[700px]:px-12">
            <div className="max-w-[620px]">
              <ChapterLabel>Product principles</ChapterLabel>
              <h2
                id="principles-title"
                className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.035em] min-[700px]:text-[42px]"
              >
                One system, three clear boundaries.
              </h2>
            </div>

            <div className="mt-9 grid gap-4 min-[760px]:grid-cols-3">
              {principles.map(({ icon: Icon, title, body }, index) => (
                <article
                  key={title}
                  className="flex flex-col rounded-[16px] border border-[#E4E7F0] bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-[#F5F2FF] text-[#5638C4]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-semibold tracking-[0.16em] text-[#9AA1B8]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#596580]">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="commitments-title" className="bg-[#F7F8FC] py-14 min-[900px]:py-20">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 min-[700px]:px-12 min-[1000px]:grid-cols-[0.8fr_1.2fr] min-[1000px]:gap-16">
            <div>
              <ChapterLabel>What we optimise for</ChapterLabel>
              <h2
                id="commitments-title"
                className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.035em] min-[700px]:text-[40px]"
              >
                Usefulness without pretending.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#596580]">
                A smaller set of capabilities that behave predictably is more useful than a long
                feature list that quietly depends on unavailable infrastructure.
              </p>
              <div className="mt-7 rounded-[14px] border border-[#E4E7F0] bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9AA1B8]">
                  Current stance
                </p>
                <p className="mt-2 text-sm leading-6 text-[#3B4766]">
                  Screen capture is not claimed as connected everywhere. Cloud policy can be disabled
                  by the operator. The updater is only fully testable in a packaged build.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {commitments.map(({ icon: Icon, title, body }) => (
                <article
                  key={title}
                  className="flex gap-4 rounded-[14px] border border-[#E4E7F0] bg-white p-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-[#E4E7F0] bg-[#FBFAFF] text-[#5638C4]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#596580]">{body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-14 min-[900px]:py-20">
          <div className="mx-auto max-w-[1120px] px-5 min-[700px]:px-12">
            <div className="flex flex-col gap-6 rounded-[20px] border border-[#D6CBFF] bg-[#F5F2FF] p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5638C4]">
                  See it for yourself
                </p>
                <h2 className="mt-2 max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">
                  Understand the full experience.
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[#596580]">
                  Explore capabilities, session controls, AI configuration and privacy choices before
                  you use Desktop.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link href="/features">
                  <Button className="h-11 w-full bg-[#6B4FE0] px-5 text-sm font-semibold text-white hover:bg-[#5638C4] sm:w-auto">
                    Explore features <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    className="h-11 w-full border-[#C8BDFB] bg-white px-5 text-sm font-semibold text-[#5638C4] sm:w-auto"
                  >
                    Support status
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

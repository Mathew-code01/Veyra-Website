'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  FileText,
  MicOff,
  Monitor,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';

const HERO_PILLS = [
  { icon: Monitor, label: 'Windows · macOS · Linux' },
  { icon: Cpu, label: 'Cloud · BYOK · Local AI' },
  { icon: MicOff, label: 'Capture off by default' },
];

const HERO_CARDS = [
  {
    icon: Sparkles,
    title: 'Practice Studio',
    body: 'Rehearse Behavioural, Technical, Case Study, or Mixed rounds with structured feedback grounded in your CV.',
    href: '/features#practice-studio',
  },
  {
    icon: FileText,
    title: 'Document & CV Context',
    body: 'Import your CV, projects, and target role notes so every suggestion starts from your real experience.',
    href: '/features#privacy-controls',
  },
  {
    icon: ShieldCheck,
    title: 'Flexible AI Modes',
    body: 'Use a standalone VEYRA subscription, pay-as-you-go credits, your own API key, or local models on your device.',
    href: '/ai-configuration',
  },
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#fbfaff] pb-16 pt-9 min-[900px]:pb-24 min-[900px]:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[680px] bg-[radial-gradient(ellipse_68%_60%_at_58%_3%,rgba(107,79,224,0.12),transparent_76%)]" />

      <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid items-center gap-10 min-[900px]:grid-cols-[0.82fr_1.18fr] min-[900px]:gap-12">
          <div className="mx-auto max-w-[560px] text-center min-[900px]:mx-0 min-[900px]:text-left">
          <h1 className="text-balance text-[38px] font-bold leading-[1.08] tracking-tight text-[#0F1B3D] min-[700px]:text-[52px] min-[1024px]:text-[58px]">
            Your Privacy-First{' '}
            <span className="bg-gradient-to-r from-[#6B4FE0] to-[#5638C4] bg-clip-text text-transparent">
              AI Interview
            </span>{' '}
            Copilot
          </h1>
          <p className="mx-auto mt-5 max-w-[530px] text-[16px] leading-[1.65] text-[#3B4766] min-[700px]:text-[18px] min-[900px]:mx-0">
            Prepare with your own CV and STAR stories, then get optional, labelled guidance
            during supported sessions in VEYRA Desktop. Capture stays off until you start it.
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 min-[560px]:flex-row min-[900px]:justify-start">
            <Link href="/download" className="w-full min-[560px]:w-auto">
              <Button
                size="lg"
                className="h-12 w-full rounded-[12px] bg-[#6B4FE0] px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(107,79,224,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#5638C4] hover:shadow-[0_14px_30px_rgba(107,79,224,0.34)] active:translate-y-0 min-[560px]:w-auto"
              >
                Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/live-copilot" className="w-full min-[560px]:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="h-12 w-full rounded-[12px] border-[#E4E7F0] bg-white px-6 text-[15px] font-semibold text-[#0F1B3D] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#6B4FE0] hover:text-[#6B4FE0] min-[560px]:w-auto"
              >
                <Play aria-hidden="true" className="h-4 w-4 fill-current text-[#6B4FE0]" />
                Explore Live Copilot
              </Button>
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 min-[900px]:justify-start">
            {HERO_PILLS.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2 text-xs font-medium text-[#59627b]">
                <Icon aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />{label}
              </span>
            ))}
          </div>
          </div>

        {/* Real captured desktop screens carry the product story; no animated fake device frame. */}
        <motion.div
          initial={reduceMotion ? false : { y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[760px]"
        >
          <div className="relative rounded-[18px] border border-[#e2def2] bg-white p-2 shadow-[0_24px_64px_rgba(15,27,61,0.14)] min-[900px]:p-3">
            <div className="overflow-hidden rounded-[12px] border border-[#e6e8f0] bg-[#F7F8FC]">
              <Image
                src="/images/desktop/dashboard-overview.png"
                alt="Captured VEYRA Desktop workspace with dashboard, Live Copilot and Practice Studio controls"
                width={1280}
                height={900}
                priority
                unoptimized
                className="h-auto w-full object-top"
              />
            </div>
          </div>
          <div className="absolute -bottom-7 right-3 w-[42%] overflow-hidden rounded-[12px] border border-white bg-white shadow-[0_14px_36px_rgba(15,27,61,0.2)] min-[560px]:right-5 min-[900px]:-right-5 min-[900px]:bottom-[-28px] min-[900px]:w-[39%]">
            <Image
              src="/images/desktop/live-copilot-overlay.png"
              alt="Captured VEYRA Live Copilot overlay showing microphone and screen capture off with manual question input"
              width={420}
              height={360}
              priority
              unoptimized
              className="h-auto w-full"
            />
          </div>
        </motion.div>
        </div>

        {/* 3-Card Feature Row directly below showcase */}
        <StaggerGrid className="mt-14 grid gap-5 min-[768px]:grid-cols-3 min-[900px]:mt-20">
          {HERO_CARDS.map(({ icon: Icon, title, body, href }) => (
            <StaggerCard key={title}>
              <Link
                href={href}
                className="group flex h-full flex-col justify-between rounded-[16px] border border-[#E4E7F0] bg-white p-6 transition-all duration-150 hover:border-[#6B4FE0]/50 hover:shadow-[0_12px_32px_rgba(15,27,61,0.08)]"
              >
                <div>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E4E7F0] bg-[#F7F8FC] text-[#6B4FE0] transition-colors group-hover:border-[#6B4FE0]/30 group-hover:bg-[#F5F2FF]">
                    <Icon aria-hidden="true" className="h-5 w-5 transition-transform group-hover:scale-110" />
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#0F1B3D]">{title}</h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#3B4766]">{body}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1B3D] transition-colors group-hover:text-[#6B4FE0]">
                  Learn more <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

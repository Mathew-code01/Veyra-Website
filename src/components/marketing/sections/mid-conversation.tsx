'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Code2, Cpu, KeyRound, Mic, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedWaveform, ScrollReveal, StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';
import { SectionHeading } from '@/components/marketing/section-heading';

export function MidConversationSection() {
  return (
    <section id="features" className="bg-[linear-gradient(180deg,#F7F8FC_0%,#FFFFFF_14%)] py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <ScrollReveal>
          <SectionHeading
            eyebrow="03 / Core capabilities"
            title={
              <>
                Everything You Need, <span className="text-veyra-indigo">Mid-Conversation</span>
              </>
            }
            description="Coding assistance, speech transcription, and context-grounded suggestions — all inside VEYRA Desktop under your control."
            align="center"
          />
        </ScrollReveal>

        {/* Full-width dark featured bento card */}
        <ScrollReveal delay={0.08} className="mt-10">
          <div className="overflow-hidden rounded-[20px] border border-[#1E293B] bg-[#0B1330] text-white shadow-[0_20px_50px_rgba(11,19,48,0.18)]">
            <div className="grid items-center gap-8 p-7 min-[900px]:grid-cols-12 min-[900px]:p-10">
              <div className="min-[900px]:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-[#D6CBFF]">
                  <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                  Technical &amp; Coding
                </span>
                <h3 className="mt-5 text-[26px] font-bold leading-tight text-white">
                  Coding &amp; System Design Support
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Dedicated coding mode and system design views help you break down problem statements,
                  walk through time and space complexity, and spot edge cases while keeping your own
                  projects and experience as context.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href="/live-copilot">
                    <Button className="h-10 rounded-[10px] bg-white px-4 text-sm font-semibold text-[#0B1330] transition-transform hover:-translate-y-0.5 hover:bg-[#F5F2FF]">
                      Explore Live Copilot <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  </Link>
                  <span className="text-[11px] text-slate-400">Proposed Desktop UI concept</span>
                </div>
              </div>

              <div className="min-[900px]:col-span-7">
                <div className="veyra-mask-reveal overflow-hidden rounded-[14px] border border-white/10 bg-[#070D22] shadow-2xl">
                  <Image
                    src="/images/product-concepts/coding-copilot-concept.jpg"
                    alt="Proposed VEYRA Coding and System Design Copilot concept showing syntax-highlighted Python and complexity analysis"
                    width={1280}
                    height={720}
                    unoptimized
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom 2-column light bento cards */}
        <StaggerGrid className="mt-5 grid gap-5 min-[820px]:grid-cols-2">
          {/* Card 1: Speech Recognition */}
          <StaggerCard>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-[#F7F8FC] p-7 transition-shadow hover:shadow-[0_12px_32px_rgba(15,27,61,0.06)] min-[900px]:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0B1330] px-3 py-1 text-xs font-semibold text-white">
                  <Mic aria-hidden="true" className="h-3.5 w-3.5 text-[#9A85F5]" />
                  Speech Recognition
                </span>
                <AnimatedWaveform />
              </div>
              <div className="mt-8">
                <h3 className="text-[24px] font-bold leading-snug text-[#0F1B3D]">
                  Local &amp; Cloud Transcription
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#3B4766]">
                  Built-in Whisper transcription pipeline with voice activity detection and live
                  transcript segmentation — or type questions manually with capture off.
                </p>
              </div>
            </div>
          </StaggerCard>

          {/* Card 2: Context-Grounded AI Answers */}
          <StaggerCard>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-[#F7F8FC] p-7 transition-shadow hover:shadow-[0_12px_32px_rgba(15,27,61,0.06)] min-[900px]:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0B1330] px-3 py-1 text-xs font-semibold text-white">
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-[#9A85F5]" />
                  AI Answers
                </span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg border border-[#E4E7F0] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0F1B3D] shadow-xs">
                    <Sparkles className="h-3 w-3 text-[#6B4FE0]" /> Cloud
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-[#E4E7F0] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0F1B3D] shadow-xs">
                    <KeyRound className="h-3 w-3 text-[#6B4FE0]" /> BYOK
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-[#E4E7F0] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0F1B3D] shadow-xs">
                    <Cpu className="h-3 w-3 text-[#6B4FE0]" /> Local
                  </span>
                </div>
              </div>
              <div className="mt-8">
                <h3 className="text-[24px] font-bold leading-snug text-[#0F1B3D]">
                  Context-Grounded Responses
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#3B4766]">
                  Every suggestion is grounded in the CV, notes, and STAR stories you authorize —
                  clearly labelled as AI-generated so your verified experience stays separate.
                </p>
              </div>
            </div>
          </StaggerCard>
        </StaggerGrid>

        {/* Centered CTA */}
        <ScrollReveal className="mt-10 text-center">
          <Link href="/register">
            <Button
              size="lg"
              className="h-11 rounded-[12px] bg-[#6B4FE0] px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#5638C4]"
            >
              Get Started Free <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </Link>
          <p className="mt-2.5 text-xs text-[#6B7694]">
            No credit card required for local &amp; BYOK setup
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from '@/components/marketing/motion-primitives';

export function CTASection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0B1330] py-20 text-center text-white min-[900px]:py-28">
      {/* Subtle pulsing concentric rings */}
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { scale: [1, 1.04, 1], opacity: [0.05, 0.09, 0.05] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
      />
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { scale: [1, 1.03, 1], opacity: [0.04, 0.07, 0.04] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[780px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
      />

      <ScrollReveal className="relative mx-auto max-w-[760px] px-5 min-[700px]:px-12">
        <h2 className="text-balance text-[36px] font-bold leading-[1.1] tracking-tight text-white min-[700px]:text-[54px]">
          Ready To Prepare With{' '}
          <span className="block text-[#9A85F5]">Confidence?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-6 text-slate-300 min-[700px]:text-[16px]">
          Bring your own CV and context. Choose Subscription, Credits, BYOK, or Local AI in VEYRA Desktop.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/download" className="w-full sm:w-auto">
            <Button
              size="lg"
              className="h-12 w-full rounded-[12px] bg-[#6B4FE0] px-6 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(107,79,224,0.38)] transition-transform hover:-translate-y-0.5 hover:bg-[#5638C4] sm:w-auto"
            >
              Download VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/register" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              className="h-12 w-full rounded-[12px] border-white/25 bg-white/5 px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
            >
              Create free account
            </Button>
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}

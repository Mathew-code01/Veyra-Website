import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LockKeyhole, ShieldCheck, Sparkles } from 'lucide-react';
import { VeyraLogo } from '@/components/marketing/logo';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-[minmax(430px,0.92fr)_minmax(0,1.08fr)]">
      <section className="flex items-center justify-center bg-white px-5 py-12 sm:px-8 sm:py-16 lg:min-h-screen lg:px-12">
        {children}
      </section>

      <aside className="relative flex items-center justify-center overflow-hidden border-t border-[#E4E7F0] bg-[#0B1330] px-5 py-12 text-white sm:px-8 sm:py-14 lg:sticky lg:top-0 lg:min-h-screen lg:border-l lg:border-t-0 lg:p-10 xl:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 75% at 50% 15%, #000 12%, transparent 82%)',
            maskImage: 'radial-gradient(ellipse 85% 75% at 50% 15%, #000 12%, transparent 82%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#6B4FE0]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#9A85F5]/15 blur-3xl"
        />

        <div className="relative w-full max-w-[560px]">
          <Link
            href="/"
            className="mb-9 flex w-fit items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A85F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
              <VeyraLogo size="sm" />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">VEYRA</span>
          </Link>

          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C6BDFB]">
            <span className="h-px w-6 bg-[#9A85F5]" aria-hidden="true" />
            Your interview workspace
          </p>
          <h2 className="mt-4 max-w-[460px] text-[32px] font-bold leading-[1.1] tracking-[-0.035em] text-white xl:text-[38px]">
            Prepare with your experience.{' '}
            <span className="text-[#C6BDFB]">Show up as yourself.</span>
          </h2>
          <p className="mt-4 max-w-[470px] text-sm leading-6 text-[#C2CADD]">
            One account connects practice, your candidate context and optional live guidance in VEYRA
            Desktop.
          </p>

          <div className="relative mt-9 [perspective:1400px]">
            <div className="overflow-hidden rounded-[16px] border border-white/15 bg-[#111A3D] shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3.5 py-2.5">
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                </span>
                <span className="text-[10px] font-medium tracking-[0.12em] text-[#AEB7CE] uppercase">
                  VEYRA Desktop · Captured UI
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.07] px-2 py-0.5 text-[9px] font-semibold text-[#D6CBFF]">
                  <ShieldCheck aria-hidden="true" className="h-2.5 w-2.5" />
                  Mic off
                </span>
              </div>
              <Image
                src="/images/desktop/dashboard-overview.png"
                alt="Captured VEYRA Desktop dashboard showing workspace readiness, recent sessions and AI provider status"
                width={1440}
                height={960}
                priority
                unoptimized
                className="h-auto w-full"
              />
            </div>

            <div className="hidden overflow-hidden rounded-[12px] border border-white/25 bg-white shadow-[0_18px_40px_rgba(0,0,0,0.45)] min-[420px]:block sm:w-[142px] w-[112px] absolute -bottom-5 right-2 sm:-bottom-7 sm:-right-3">
              <Image
                src="/images/desktop/live-copilot-overlay.png"
                alt="Captured VEYRA Live Copilot overlay with visible microphone and screen capture controls"
                width={420}
                height={480}
                unoptimized
                className="h-auto w-full"
              />
            </div>
          </div>

          <div className="mt-12 grid gap-2.5 text-xs text-[#C2CADD]">
            <span className="flex items-center gap-2">
              <LockKeyhole aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#9A85F5]" />
              Secure cookies · no tokens in browser storage
            </span>
            <span className="flex items-center gap-2">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#9A85F5]" />
              Capture off by default · pause or stop in Desktop
            </span>
          </div>
        </div>
      </aside>
    </main>
  );
}

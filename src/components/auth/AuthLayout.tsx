import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LockKeyhole, ShieldCheck } from 'lucide-react';
import { VeyraLogo } from '@/components/marketing/logo';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-white lg:grid lg:grid-cols-[0.94fr_1.06fr]">
      <section className="flex min-h-screen items-center justify-center bg-white px-5 py-10 sm:px-8 lg:px-12">
        {children}
      </section>

      <aside className="relative hidden overflow-hidden border-l border-[#E4E7F0] bg-[#0B1330] p-10 text-white lg:flex lg:items-center lg:justify-center xl:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#6B4FE0]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#9A85F5]/15 blur-3xl"
        />

        <div className="relative w-full max-w-xl">
          <Link href="/" className="mb-8 inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
              <VeyraLogo size="sm" />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">VEYRA</span>
          </Link>

          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A85F5]">
            Your interview workspace
          </p>
          <h2 className="mt-3 max-w-lg text-3xl font-bold leading-[1.12] tracking-tight text-white xl:text-4xl">
            Prepare with your experience.{' '}
            <span className="text-[#9A85F5]">Show up as yourself.</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-6 text-slate-300">
            Practice before the interview, organize the CV context you choose to share, and keep optional Desktop guidance under your control.
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-[#111A3D] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <div className="mb-2.5 flex items-center justify-between px-1.5">
              <span className="text-[11px] font-medium text-slate-300">
                VEYRA Live Copilot · Captured Desktop UI
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#D6CBFF]">
                <ShieldCheck aria-hidden="true" className="h-3 w-3" />
                Capture controls visible
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10">
              <Image
                src="/images/desktop/live-copilot-overlay.png"
                alt="Captured VEYRA Live Copilot overlay showing the microphone and screen capture controls and manual question entry"
                width={420}
                height={360}
                unoptimized
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-300">
            <LockKeyhole aria-hidden="true" className="h-4 w-4 shrink-0 text-[#9A85F5]" />
            <span>
              Choose Subscription, Credits, BYOK (OS safeStorage), or Local AI on compatible hardware.
            </span>
          </div>
        </div>
      </aside>
    </main>
  );
}

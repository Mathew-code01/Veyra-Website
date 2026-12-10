import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Check, Download, MicOff, ShieldCheck, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChapterLabel } from './chrome';

const SETUP_ROWS = [
  { icon: Sparkles, label: 'Context', value: 'CV · 3 STAR stories · role notes', tone: 'indigo' },
  { icon: SlidersHorizontal, label: 'AI mode', value: 'Chosen in VEYRA Desktop', tone: 'slate' },
  { icon: MicOff, label: 'Capture', value: 'Off until you start', tone: 'green' },
  { icon: ShieldCheck, label: 'Control', value: 'Pause · hide · stop', tone: 'green' },
];

export function MarketingCta({
  eyebrow,
  title,
  body,
  primaryLabel = 'Download VEYRA',
  primaryHref = '/download',
  secondaryLabel,
  secondaryHref,
  note,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  body: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  note?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#0B1330] py-16 text-white min-[900px]:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(185,169,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(185,169,255,0.07) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 60% 30%, #000 5%, transparent 78%)',
            maskImage: 'radial-gradient(ellipse 70% 80% at 60% 30%, #000 5%, transparent 78%)',
          }}
        />
        <div className="absolute right-[-160px] top-[-180px] h-[520px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(107,79,224,0.28),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid items-center gap-10 min-[980px]:grid-cols-12 min-[980px]:gap-12">
          <div className="min-[980px]:col-span-7">
            <ChapterLabel light>{eyebrow}</ChapterLabel>
            <h2 className="mt-4 max-w-[640px] text-balance text-[34px] font-bold leading-[1.05] tracking-[-0.035em] text-white min-[700px]:text-[48px] min-[1100px]:text-[54px]">
              {title}
            </h2>
            <p className="mt-4 max-w-[540px] text-[15px] leading-[1.7] text-slate-300">{body}</p>

            <div className="mt-7 flex flex-col gap-3 min-[520px]:flex-row">
              <Link href={primaryHref} className="w-full min-[520px]:w-auto">
                <Button
                  size="lg"
                  className="h-12 w-full rounded-[12px] bg-white px-6 text-[15px] font-semibold text-[#0B1330] transition-all hover:-translate-y-0.5 hover:bg-[#F5F2FF] min-[520px]:w-auto"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  {primaryLabel}
                </Button>
              </Link>
              {secondaryLabel && secondaryHref ? (
                <Link href={secondaryHref} className="w-full min-[520px]:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 w-full rounded-[12px] border-white/25 bg-white/5 px-6 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10 min-[520px]:w-auto"
                  >
                    {secondaryLabel} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Link>
              ) : null}
            </div>

            {note ? <p className="mt-4 text-[11px] leading-5 text-slate-500">{note}</p> : null}
          </div>

          <div className="min-[980px]:col-span-5">
            <div className="rounded-[18px] border border-white/10 bg-[#111A3D] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.28)] min-[700px]:p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400">Session setup</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-400">
                  Illustrative
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {SETUP_ROWS.map(({ icon: Icon, label, value, tone }) => (
                  <div key={label} className="flex items-center gap-3 rounded-[10px] border border-white/10 bg-white/[0.03] px-3 py-2.5">
                    <span
                      className={[
                        'grid h-7 w-7 shrink-0 place-items-center rounded-md',
                        tone === 'green'
                          ? 'bg-[#1F8A5B]/15 text-[#7EE2B8]'
                          : tone === 'indigo'
                            ? 'bg-[#6B4FE0]/20 text-[#D6CBFF]'
                            : 'bg-white/5 text-slate-400',
                      ].join(' ')}
                    >
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold text-white">{label}</p>
                      <p className="mt-0.5 truncate text-[9px] text-slate-500">{value}</p>
                    </div>
                    <Check aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#7EE2B8]" />
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-[9px] border border-white/10 bg-white/[0.03] px-3 py-2.5">
                <p className="text-[9px] leading-4 text-slate-400">
                  Availability, permissions and processing options vary by release and device. Check
                  the Download page for published builds.
                </p>
              </div>
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

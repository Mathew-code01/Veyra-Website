import type { ReactNode } from 'react';

/**
 * Shared chrome for illustrative product surfaces.
 *
 * These frames are deliberately plain: the marketing pages use them to present
 * both captured VEYRA screenshots and hand-built React demonstrations with the
 * same visual grammar, so a visitor can tell what is real product UI and what
 * is an illustration.
 */
export function ProductFrame({
  label,
  children,
  right,
  tone = 'light',
  className = '',
}: {
  label: string;
  children: ReactNode;
  right?: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const dark = tone === 'dark';

  return (
    <div
      className={[
        'overflow-hidden rounded-[18px] border shadow-[0_24px_70px_rgba(15,27,61,0.14)]',
        dark ? 'border-white/10 bg-[#0B1330]' : 'border-[#E4E7F0] bg-white',
        className,
      ].join(' ')}
    >
      <div
        className={[
          'flex items-center justify-between gap-3 border-b px-4 py-3',
          dark ? 'border-white/10 bg-white/[0.04]' : 'border-[#E4E7F0] bg-[#F7F8FC]',
        ].join(' ')}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${dark ? 'bg-white/20' : 'bg-[#CBD5E1]'}`} />
            <span className={`h-2 w-2 rounded-full ${dark ? 'bg-white/20' : 'bg-[#CBD5E1]'}`} />
            <span className={`h-2 w-2 rounded-full ${dark ? 'bg-white/20' : 'bg-[#CBD5E1]'}`} />
          </span>
          <span
            className={[
              'truncate text-[11px] font-semibold uppercase tracking-[0.13em]',
              dark ? 'text-slate-400' : 'text-[#6B7694]',
            ].join(' ')}
          >
            {label}
          </span>
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

export function StatusChip({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'active' | 'paused' | 'ai' | 'confirmed';
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: 'border-[#E4E7F0] bg-white/85 text-[#6B7694]',
    active: 'border-[#1F8A5B]/25 bg-[#E6F5EE] text-[#1F8A5B]',
    paused: 'border-[#B45309]/25 bg-[#FDF3E3] text-[#9A5B00]',
    ai: 'border-[#6B4FE0]/25 bg-[#F5F2FF] text-[#5638C4]',
    confirmed: 'border-[#1F8A5B]/25 bg-[#E6F5EE] text-[#1F8A5B]',
  };

  return (
    <span
      className={[
        'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold leading-none',
        tones[tone],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}

/** Small uppercase label with a leading rule — the shared chapter marker. */
export function ChapterLabel({
  children,
  light = false,
  className = '',
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p
      className={[
        'inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em]',
        light ? 'text-[#B9A9FF]' : 'text-[#6B4FE0]',
        className,
      ].join(' ')}
    >
      <span aria-hidden="true" className="h-px w-7 bg-current opacity-70" />
      {children}
    </p>
  );
}

/** Quiet, honest annotation used under illustrative product surfaces. */
export function IllustrationNote({
  children,
  light = false,
  className = '',
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p
      className={[
        'text-[11px] leading-5',
        light ? 'text-slate-400' : 'text-[#6B7694]',
        className,
      ].join(' ')}
    >
      {children}
    </p>
  );
}

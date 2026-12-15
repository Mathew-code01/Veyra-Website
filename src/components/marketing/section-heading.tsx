import type { ReactNode } from 'react';

/**
 * Shared typographic primitives for marketing sections.
 * Keeps the homepage and pricing page speaking the same visual language:
 * a small indigo chapter label, a tight navy display heading and a muted lead.
 */
export function Eyebrow({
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
        'inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.17em] shadow-[0_5px_18px_rgba(15,27,61,0.035)]',
        light
          ? 'border-white/15 bg-white/[0.045] text-[#C9BEFF]'
          : 'border-[#E8E3F8] bg-white text-veyra-indigo',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-current shadow-[0_0_0_3px_currentColor] opacity-70" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  id,
  className = '',
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
  id?: string;
  className?: string;
}) {
  const centered = align === 'center';

  return (
    <div
      className={[
        centered ? 'mx-auto max-w-[720px] text-center' : 'max-w-[720px]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={centered ? 'flex justify-center' : undefined}>
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
      </div>
      <h2
        id={id}
        className={[
          'text-balance mt-5 text-[30px] font-bold leading-[1.08] tracking-[-0.045em] min-[900px]:text-[44px]',
          light ? 'text-white' : 'text-veyra-navy',
        ].join(' ')}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={[
            'mx-auto mt-4 max-w-[680px] text-[15px] leading-[1.75] sm:text-[16px]',
            light ? 'text-slate-300' : 'text-[#3B4766]',
          ].join(' ')}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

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
        'inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]',
        light ? 'text-[#B9A9FF]' : 'text-veyra-indigo',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span aria-hidden="true" className="h-px w-6 shrink-0 bg-current opacity-70" />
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
          'text-balance mt-4 text-[30px] font-bold leading-[1.12] tracking-tight min-[900px]:text-[42px]',
          light ? 'text-white' : 'text-veyra-navy',
        ].join(' ')}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={[
            'mt-3 text-[16px] leading-[1.6]',
            light ? 'text-slate-300' : 'text-[#3B4766]',
          ].join(' ')}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

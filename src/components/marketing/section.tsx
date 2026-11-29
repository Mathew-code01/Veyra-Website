import * as React from 'react';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Content height class: 1 or 2 screens (taste-skill --h). Default 1. */
  h?: 1 | 2;
  /** Ground variant: 'white' | 'canvas' | 'brand-soft'. */
  ground?: 'white' | 'canvas' | 'brand-soft';
  /** Whether this section is the hero (first screen). */
  hero?: boolean;
}

const GROUND_CLASSES: Record<string, string> = {
  white: 'bg-white',
  canvas: 'bg-secondary/10',
  'brand-soft': 'bg-[#F5F2FF]',
};

export function Section({ children, h = 1, ground = 'white', hero = false, className }: SectionProps) {
  return (
    <section
      className={[
        'relative py-10 min-[700px]:py-[72px]',
        GROUND_CLASSES[ground],
        className,
      ].filter(Boolean).join(' ')}
      style={{ '--h': String(h) } as any}
      {...(hero ? { 'data-enter': true } : {})}
    >
      {children}
    </section>
  );
}

export interface WrapProps extends React.HTMLAttributes<HTMLDivElement> {}
export function Wrap({ children, className }: WrapProps) {
  return (
    <div className={`mx-auto max-w-[1280px] px-5 min-[700px]:px-12 ${className ?? ''}`}>
      {children}
    </div>
  );
}

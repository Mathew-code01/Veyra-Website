import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from '@/components/marketing/motion-primitives';
import { Eyebrow } from '@/components/marketing/section-heading';

export function ResponsibleUseSection() {
  return (
    <section className="bg-white py-16 min-[900px]:py-24">
      <ScrollReveal className="mx-auto max-w-[1040px] px-5 min-[700px]:px-12">
        <Eyebrow>10 / Responsible use</Eyebrow>
        <p className="mt-5 text-[22px] font-medium leading-[1.45] tracking-tight text-[#9AA1B8] sm:text-[28px] min-[900px]:text-[32px]">
          VEYRA is built for preparation, practice, and conversations where AI assistance is{' '}
          <span className="text-[#0F1B3D]">permitted</span>. Mock interviews, STAR story coaching,
          self-study, and permitted calls.{' '}
          <span className="text-[#0F1B3D]">Check the rules first.</span> If an employer, school, or
          platform prohibits live assistance,{' '}
          <span className="text-[#6B4FE0]">respect their policy</span>.
        </p>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E4E7F0] pt-6 sm:flex-row sm:items-center">
          <p className="max-w-md text-xs leading-5 text-[#6B7694]">
            Capture in VEYRA Desktop is off by default and always visible when active. Questions
            about privacy or responsible use?
          </p>
          <Link href="/privacy">
            <Button
              variant="outline"
              className="h-10 rounded-[10px] border-[#E4E7F0] bg-white px-4 text-xs font-semibold text-[#0F1B3D] transition-colors hover:border-[#6B4FE0] hover:text-[#6B4FE0]"
            >
              Read Privacy &amp; Policy <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}

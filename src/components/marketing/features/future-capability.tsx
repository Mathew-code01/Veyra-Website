import { ArrowUpRight, CircleDashed, FlaskConical, Layers3, Sparkles } from 'lucide-react';
import { ChapterLabel } from '@/components/marketing/product/chrome';

const ROADMAP = [
  {
    status: 'In development',
    tone: 'indigo',
    icon: FlaskConical,
    title: 'Deeper app-aware context',
    body: 'Richer understanding of the active application and the question on screen, while keeping capture and context selection visible.',
    caveat: 'Not available in every build. No release date is promised.',
  },
  {
    status: 'Planned',
    tone: 'slate',
    icon: Sparkles,
    title: 'More natural voice turn-taking',
    body: 'Lower-latency speech and more natural read-aloud, where the configured provider and device support it.',
    caveat: 'Planned exploration. Availability and quality will vary by setup.',
  },
  {
    status: 'Planned',
    tone: 'slate',
    icon: Layers3,
    title: 'Team preparation workspaces',
    body: 'Shared candidate context and review for coaching teams, with clear separation between each candidate’s evidence.',
    caveat: 'Planned. Subject to release, administration and consent design.',
  },
] as const;

export function FutureCapabilitySection() {
  return (
    <section id="roadmap" className="scroll-mt-24 border-t border-[#EEF0F6] bg-white py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <div className="grid gap-6 min-[900px]:grid-cols-12 min-[900px]:items-end">
          <div className="min-[900px]:col-span-7">
            <ChapterLabel>08 / What is next</ChapterLabel>
            <h2 className="mt-4 max-w-[720px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B3D] min-[700px]:text-[44px]">
              A product roadmap should be honest about the present.
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-[1.7] text-[#3B4766] min-[900px]:col-span-5 min-[900px]:justify-self-end">
            These are directions we are exploring, not features you can use today. Anything available
            now is described in the sections above and in VEYRA Desktop.
          </p>
        </div>

        <div className="mt-9 overflow-hidden rounded-[16px] border border-[#E4E7F0]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E7F0] bg-[#F7F8FC] px-4 py-3 min-[700px]:px-5">
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
              <CircleDashed aria-hidden="true" className="h-3.5 w-3.5 text-[#6B4FE0]" />
              Forward-looking capabilities
            </span>
            <span className="rounded-full border border-[#B45309]/25 bg-[#FDF3E3] px-2.5 py-1 text-[9px] font-semibold text-[#9A5B00]">
              Not available today
            </span>
          </div>

          <div className="grid min-[900px]:grid-cols-3">
            {ROADMAP.map(({ status, tone, icon: Icon, title, body, caveat }, index) => (
              <article
                key={title}
                className={[
                  'relative flex flex-col p-5 min-[700px]:p-6',
                  index > 0 ? 'border-t border-[#E4E7F0] min-[900px]:border-l min-[900px]:border-t-0' : '',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={[
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-semibold',
                      tone === 'indigo'
                        ? 'border-[#6B4FE0]/25 bg-[#F5F2FF] text-[#5638C4]'
                        : 'border-[#E4E7F0] bg-[#F7F8FC] text-[#6B7694]',
                    ].join(' ')}
                  >
                    <Icon aria-hidden="true" className="h-3 w-3" />
                    {status}
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-[#CBD5E1]">0{index + 1}</span>
                </div>
                <h3 className="mt-4 text-[18px] font-bold tracking-tight text-[#0F1B3D]">{title}</h3>
                <p className="mt-2 text-[12px] leading-6 text-[#3B4766]">{body}</p>
                <p className="mt-4 border-t border-[#E4E7F0] pt-3 text-[10px] leading-4 text-[#9AA1B8]">{caveat}</p>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-2 border-t border-[#E4E7F0] bg-[#FBFAFF] px-4 py-3 min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between min-[700px]:px-5">
            <p className="text-[10px] leading-4 text-[#6B7694]">
              Roadmap items can change or be removed. They are not a purchase promise or a guarantee of
              future availability.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#5638C4] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]"
            >
              Ask about availability <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

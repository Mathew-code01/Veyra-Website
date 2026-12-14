import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal, StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';
import { SectionHeading } from '@/components/marketing/section-heading';

export function WorkspaceShowcaseSection() {
  return (
    <section className="bg-white py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <ScrollReveal>
          <SectionHeading
            eyebrow="05 / The workspace"
            align="center"
            title={
              <>
                Your Desktop Workspace, <span className="text-veyra-indigo">In Practice</span>
              </>
            }
            description="Built natively for Windows, macOS, and Linux — keeping preparation, live guidance, and candidate context in one place."
          />
        </ScrollReveal>

        {/* Top full-width Bento card */}
        <ScrollReveal delay={0.06} className="mt-10">
          <div className="overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-[#F7F8FC] shadow-[0_10px_30px_rgba(15,27,61,0.05)]">
            <div className="grid items-center gap-8 p-7 min-[900px]:grid-cols-12 min-[900px]:p-10">
              <div className="min-[900px]:col-span-5">
                <span className="inline-flex rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#5638C4]">
                  VEYRA Desktop · Captured UI
                </span>
                <h3 className="mt-3 text-[26px] font-bold text-[#0F1B3D]">Native Desktop App</h3>
                <p className="mt-3 text-sm leading-6 text-[#3B4766]">
                Keep your profile, projects, CVs, and supporting documents in a single native
                workspace. Review the context VEYRA can use before a session.
                </p>
                <div className="mt-6">
                  <Link href="/download">
                    <Button className="h-11 rounded-[12px] bg-[#6B4FE0] px-5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#5638C4]">
                      <Download aria-hidden="true" className="h-4 w-4" />
                      Download for Desktop
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="min-[900px]:col-span-7">
                <div className="overflow-hidden rounded-[14px] border border-[#E4E7F0] bg-white shadow-[0_16px_40px_rgba(15,27,61,0.10)]">
                  <Image
                    src="/images/desktop/dashboard-overview.png"
                    alt="Captured VEYRA Desktop dashboard showing workspace readiness, recent sessions, AI provider and local runtime status"
                    width={1440}
                    height={960}
                    unoptimized
                    className="h-auto w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Product screens: real captured Desktop views, not generic mockups. */}
        <StaggerGrid className="mt-5 grid gap-5 min-[860px]:grid-cols-2 lg:grid-cols-3">
          <StaggerCard>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-[#F7F8FC] p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,27,61,0.09)] min-[900px]:p-7">
              <div>
                <span className="inline-flex rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5638C4]">
                  VEYRA Desktop · Captured UI
                </span>
                <h3 className="mt-3 text-[21px] font-bold tracking-tight text-[#0F1B3D]">Live Interview Copilot</h3>
                <p className="mt-2 text-[13px] leading-6 text-[#3B4766]">
                  Keep the compact companion close, review session state and enter a question manually when you need to.
                </p>
                <Link href="/live-copilot" className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#6548D7] hover:text-[#4E35B6]">
                  Explore Live Copilot <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-6 overflow-hidden rounded-[13px] border border-[#E4E7F0] bg-white shadow-sm">
                <Image
                  src="/images/desktop/live-copilot-overlay.png"
                  alt="VEYRA Live Copilot overlay with visible microphone and screen capture controls"
                  width={1280}
                  height={720}
                  unoptimized
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </StaggerCard>

          <StaggerCard>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-[#F7F8FC] p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,27,61,0.09)] min-[900px]:p-7">
              <div>
                <span className="inline-flex rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5638C4]">
                  VEYRA Desktop · Captured UI
                </span>
                <h3 className="mt-3 text-[21px] font-bold tracking-tight text-[#0F1B3D]">Practice Studio</h3>
                <p className="mt-2 text-[13px] leading-6 text-[#3B4766]">
                  Rehearse structured interview rounds, work through follow-up questions and review where your answers can improve.
                </p>
                <Link href="/features#practice-studio" className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#6548D7] hover:text-[#4E35B6]">
                  Explore Practice Studio <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-6 overflow-hidden rounded-[13px] border border-[#E4E7F0] bg-white shadow-sm">
                <Image
                  src="/images/desktop/practice-studio.png"
                  alt="VEYRA Desktop Practice Studio interface"
                  width={1440}
                  height={960}
                  unoptimized
                  className="h-auto w-full object-cover object-top"
                />
              </div>
            </div>
          </StaggerCard>

          <StaggerCard>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-[#F7F8FC] p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,27,61,0.09)] min-[900px]:p-7">
              <div>
                <span className="inline-flex rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5638C4]">
                  VEYRA Desktop · Captured UI
                </span>
                <h3 className="mt-3 text-[21px] font-bold tracking-tight text-[#0F1B3D]">Documents Library</h3>
                <p className="mt-2 text-[13px] leading-6 text-[#3B4766]">
                  Keep your CV, project evidence and role notes organised, then choose the material available to a session.
                </p>
                <Link href="/features#privacy-controls" className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#6548D7] hover:text-[#4E35B6]">
                  Explore candidate context <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-6 overflow-hidden rounded-[13px] border border-[#E4E7F0] bg-white shadow-sm">
                <Image
                  src="/images/desktop/documents-library.png"
                  alt="VEYRA Desktop Documents Library interface"
                  width={1440}
                  height={960}
                  unoptimized
                  className="h-auto w-full object-cover object-top"
                />
              </div>
            </div>
          </StaggerCard>
        </StaggerGrid>
      </div>
    </section>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal, StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';

export function WorkspaceShowcaseSection() {
  return (
    <section className="bg-white py-16 min-[900px]:py-24">
      <div className="mx-auto max-w-[1280px] px-5 min-[700px]:px-12">
        <ScrollReveal className="mx-auto max-w-[680px] text-center">
          <h2 className="text-balance text-[30px] font-bold leading-[1.15] tracking-tight text-[#0F1B3D] min-[900px]:text-[42px]">
            Your Desktop Workspace, <span className="text-[#6B4FE0]">In Practice</span>
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#3B4766]">
            Built natively for Windows, macOS, and Linux — keeping preparation, live guidance, and candidate context in one place.
          </p>
        </ScrollReveal>

        {/* Top full-width Bento card */}
        <ScrollReveal delay={0.06} className="mt-10">
          <div className="overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-[#F7F8FC] shadow-[0_10px_30px_rgba(15,27,61,0.05)]">
            <div className="grid items-center gap-8 p-7 min-[900px]:grid-cols-12 min-[900px]:p-10">
              <div className="min-[900px]:col-span-5">
                <span className="inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#5638C4] shadow-2xs">
                  VEYRA Desktop v0.5.6 · Captured UI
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
                    src="/images/desktop/candidate-profile.png"
                    alt="Captured VEYRA Desktop candidate profile showing editable work context, stories, education, and document sections"
                    width={1280}
                    height={900}
                    unoptimized
                    className="h-auto w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom 2-column Bento cards showing captured, verified desktop screens */}
        <StaggerGrid className="mt-5 grid gap-5 min-[860px]:grid-cols-2">
          <StaggerCard>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-[#F7F8FC] p-7 transition-shadow hover:shadow-[0_14px_34px_rgba(15,27,61,0.08)] min-[900px]:p-8">
              <div>
                <span className="inline-flex rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#5638C4]">
                  VEYRA Desktop · Captured UI
                </span>
                <h3 className="mt-3 text-[22px] font-bold text-[#0F1B3D]">Live Interview Copilot</h3>
                <p className="mt-2 text-sm leading-6 text-[#3B4766]">
                  Open a user-controlled overlay, review capture status, and enter a question manually. Capture options remain under your control.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Link href="/live-copilot">
                    <Button className="h-10 rounded-[10px] bg-[#0B1330] px-4 text-sm font-semibold text-white hover:bg-[#1A264E]">
                      Explore Live Copilot
                    </Button>
                  </Link>
                  <Link href="/privacy">
                    <Button variant="outline" className="h-10 rounded-[10px] border-[#E4E7F0] bg-white px-4 text-sm font-semibold text-[#0F1B3D]">
                      Capture controls <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="mt-6 overflow-hidden rounded-[14px] border border-[#E4E7F0] bg-white shadow-sm">
                <Image
                  src="/images/desktop/live-copilot-overlay.png"
                  alt="Captured VEYRA Live Copilot overlay with microphone and screen capture off and a manual question field"
                  width={1280}
                  height={720}
                  unoptimized
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </StaggerCard>

          <StaggerCard>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#E4E7F0] bg-[#F7F8FC] p-7 transition-shadow hover:shadow-[0_14px_34px_rgba(15,27,61,0.08)] min-[900px]:p-8">
              <div>
                <span className="inline-flex rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#5638C4]">
                  VEYRA Desktop · Captured UI
                </span>
                <h3 className="mt-3 text-[22px] font-bold text-[#0F1B3D]">Practice Studio</h3>
                <p className="mt-2 text-sm leading-6 text-[#3B4766]">
                  Choose Behavioural, Technical, Case Study, or Mixed sessions, attach a job description, and review structured feedback.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Link href="/features#practice-studio">
                    <Button className="h-10 rounded-[10px] bg-[#0B1330] px-4 text-sm font-semibold text-white hover:bg-[#1A264E]">
                      Explore Practice Studio
                    </Button>
                  </Link>
                  <Link href="/ai-configuration">
                    <Button variant="outline" className="h-10 rounded-[10px] border-[#E4E7F0] bg-white px-4 text-sm font-semibold text-[#0F1B3D]">
                      AI configuration <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="mt-6 overflow-hidden rounded-[14px] border border-[#E4E7F0] bg-white shadow-sm">
                <Image
                  src="/images/desktop/practice-studio.png"
                  alt="VEYRA Practice Studio setup screen"
                  width={1280}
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

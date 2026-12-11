import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CircleAlert,
  CreditCard,
  FileText,
  KeyRound,
  Scale,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { ChapterLabel } from '@/components/marketing/product/chrome';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Plain-language terms for the VEYRA website, VEYRA Desktop and the Veyra Platform.',
};

const sections = [
  {
    id: 'service',
    icon: Scale,
    title: 'What these terms cover',
    body: [
      'These terms govern your use of the VEYRA website, the VEYRA Desktop application and the Veyra Platform account services that connect them.',
      'VEYRA Desktop is where interview preparation and live assistance run. This website is the customer-facing account portal: sign-in, subscriptions, devices, usage and support status.',
    ],
  },
  {
    id: 'accounts',
    icon: UserCheck,
    title: 'Your account',
    body: [
      'You are responsible for keeping your credentials secure and for activity on devices you authorise. Sign-in is handled through Supabase Auth; session tokens are held in secure cookies rather than browser storage.',
      'You can review and revoke authorised devices, and request account deletion, from the account dashboard where the Platform exposes those controls.',
    ],
  },
  {
    id: 'billing',
    icon: CreditCard,
    title: 'Plans and billing',
    body: [
      'Subscriptions and payments are managed by the Veyra Platform. Payment state is taken from verified Platform records and webhooks, not from browser-side assumptions.',
      'No charge is made without an explicit action. Where a plan is shown as unavailable, VEYRA does not accept payment for it.',
    ],
  },
  {
    id: 'acceptable-use',
    icon: ShieldCheck,
    title: 'Acceptable use',
    body: [
      'Use VEYRA only in interviews and assessments where AI assistance, note-taking or preparation tools are permitted. You remain responsible for following the rules of the interviewer, employer, platform or assessment provider.',
      'Do not use VEYRA to misrepresent your identity, experience or work, or to record people without the consent required where you are.',
    ],
  },
  {
    id: 'capture',
    icon: KeyRound,
    title: 'Capture and permissions',
    body: [
      'Microphone and screen capture are off by default. Where a release supports capture, the active state is shown in Desktop and you can pause or stop it.',
      'Permission availability depends on your operating system, your build and how you configure the app. VEYRA does not claim that every capture mode works on every device.',
    ],
  },
  {
    id: 'availability',
    icon: FileText,
    title: 'Availability and changes',
    body: [
      'The Download page lists only verified release assets. A release may be unavailable while assets are being prepared, and not every operating system or architecture is published.',
      'Features, providers and limits can change between releases. Check the release notes and your in-app settings for the behaviour of the build you are running.',
    ],
  },
] as const;

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header />
      <main>
        <section className="relative overflow-hidden border-b border-[#E4E7F0] bg-[#FBFAFF] pb-14 pt-24 sm:pt-28 min-[900px]:pb-20 min-[900px]:pt-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(107,79,224,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(107,79,224,0.055) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
              WebkitMaskImage:
                'radial-gradient(ellipse 78% 68% at 50% 0%, #000 10%, transparent 78%)',
              maskImage: 'radial-gradient(ellipse 78% 68% at 50% 0%, #000 10%, transparent 78%)',
            }}
          />
          <div className="relative mx-auto grid max-w-[1180px] gap-10 px-5 min-[700px]:px-12 min-[1000px]:grid-cols-[1.15fr_0.85fr] min-[1000px]:items-end">
            <div>
              <ChapterLabel>Legal / Terms of service</ChapterLabel>
              <h1 className="mt-5 max-w-[680px] text-balance text-[40px] font-bold leading-[1.03] tracking-[-0.04em] min-[700px]:text-[54px]">
                Clear rules for an honest product.
              </h1>
              <p className="mt-5 max-w-[560px] text-[16px] leading-[1.7] text-[#3B4766]">
                Plain-language terms for the website, VEYRA Desktop and the Veyra Platform. They
                describe how the service is meant to be used, not marketing promises.
              </p>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-[#6B7694]">
                Last updated · November 2026
              </p>
            </div>

            <aside className="rounded-[16px] border border-[#E4E7F0] bg-white p-5 shadow-[0_18px_44px_rgba(15,27,61,0.07)]">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[#FFF6E5] text-[#946200]">
                  <CircleAlert aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold">Product summary, not legal advice</h2>
                  <p className="mt-1 text-xs leading-5 text-[#596580]">
                    This page summarises the terms the product is built around. Final legal wording is
                    subject to review; it makes no compliance or certification claim.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="bg-white py-14 min-[900px]:py-20">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 min-[700px]:px-12 min-[1000px]:grid-cols-[240px_minmax(0,1fr)] min-[1000px]:gap-16">
            <nav aria-label="Terms contents" className="hidden min-[1000px]:block">
              <div className="sticky top-28">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9AA1B8]">
                  On this page
                </p>
                <ol className="mt-4 space-y-1 border-l border-[#E4E7F0]">
                  {sections.map(({ id, title }, index) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className="-ml-px flex gap-2 border-l border-transparent py-2 pl-4 text-sm text-[#596580] transition-colors hover:border-[#6B4FE0] hover:text-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]"
                      >
                        <span className="tabular-nums text-[#B4BACB]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {title}
                      </a>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 rounded-[12px] border border-[#E4E7F0] bg-[#F7F8FC] p-4">
                  <p className="text-xs leading-5 text-[#596580]">
                    Questions about how data is handled? The privacy page covers capture states and
                    controls.
                  </p>
                  <Link
                    href="/privacy"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5638C4] hover:text-[#3F259E]"
                  >
                    Privacy overview <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </nav>

            <div className="min-w-0">
              <div className="space-y-12">
                {sections.map(({ id, icon: Icon, title, body }, index) => (
                  <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-[10px] border border-[#E4E7F0] bg-[#F7F8FC] text-[#5638C4]">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-semibold tabular-nums tracking-[0.16em] text-[#9AA1B8]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h2 id={`${id}-title`} className="mt-5 text-2xl font-semibold tracking-tight">
                      {title}
                    </h2>
                    <div className="mt-3 space-y-3">
                      {body.map((paragraph) => (
                        <p key={paragraph} className="text-[15px] leading-7 text-[#596580]">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-14 flex flex-col gap-4 rounded-[16px] border border-[#D6CBFF] bg-[#F5F2FF] p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-base font-semibold">Need the data-handling detail?</h2>
                  <p className="mt-1 text-sm leading-6 text-[#596580]">
                    See what VEYRA can access, when, and how you stay in control.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                  <Button asChild className="h-10 rounded-[10px] bg-[#6B4FE0] px-4 text-sm font-semibold text-white hover:bg-[#5638C4]">
                    <Link href="/privacy">Privacy overview</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-10 rounded-[10px] border-[#C8BDFB] bg-white px-4 text-sm font-semibold text-[#5638C4] hover:bg-white"
                  >
                    <Link href="/contact">Support status</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

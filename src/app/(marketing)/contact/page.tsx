import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CircleAlert,
  Download,
  LifeBuoy,
  LockKeyhole,
  MailX,
  Settings2,
  ShieldCheck,
} from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { ChapterLabel } from '@/components/marketing/product/chrome';

export const metadata: Metadata = {
  title: 'Support status',
  description: 'Verified VEYRA support options and the current state of direct support availability.',
};

const routes = [
  {
    icon: BookOpen,
    title: 'Product answers',
    body: 'Setup, AI modes, capture behaviour, local models and account questions are covered in the FAQ.',
    href: '/faq',
    action: 'Read the FAQ',
  },
  {
    icon: Download,
    title: 'Desktop availability',
    body: 'Check published installers, platforms and verification details before you download.',
    href: '/download',
    action: 'Check releases',
  },
  {
    icon: Settings2,
    title: 'Account and billing',
    body: 'Review your subscription, devices, usage and notifications from the account dashboard.',
    href: '/dashboard',
    action: 'Open dashboard',
  },
  {
    icon: LockKeyhole,
    title: 'Privacy and capture',
    body: 'See what VEYRA can access, when it is used, and which controls are available to you.',
    href: '/privacy',
    action: 'Read privacy overview',
  },
] as const;

export default function ContactPage() {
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
          <div className="relative mx-auto grid max-w-[1180px] gap-10 px-5 min-[700px]:px-12 min-[1000px]:grid-cols-[1.1fr_0.9fr] min-[1000px]:items-center">
            <div>
              <ChapterLabel>Support / Verified routes</ChapterLabel>
              <h1 className="mt-5 max-w-[640px] text-balance text-[40px] font-bold leading-[1.04] tracking-[-0.04em] min-[700px]:text-[54px]">
                Find the answer that actually exists.
              </h1>
              <p className="mt-5 max-w-[540px] text-[16px] leading-[1.7] text-[#3B4766]">
                VEYRA does not run a placeholder contact form. These are the routes that are live
                today, with the current status of direct support stated plainly.
              </p>
              <div className="mt-7 flex flex-col gap-3 min-[560px]:flex-row">
                <Link href="/faq" className="w-full min-[560px]:w-auto">
                  <Button
                    size="lg"
                    className="h-12 w-full bg-[#6B4FE0] px-6 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(107,79,224,0.24)] hover:bg-[#5638C4] min-[560px]:w-auto"
                  >
                    Browse the guide <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/download" className="w-full min-[560px]:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-12 w-full border-[#D8DDEA] bg-white px-6 text-[15px] font-semibold text-[#0F1B3D] hover:border-[#6B4FE0] hover:text-[#5638C4] min-[560px]:w-auto"
                  >
                    Download status
                  </Button>
                </Link>
              </div>
            </div>

            <div className="rounded-[18px] border border-[#E4E7F0] bg-white p-6 shadow-[0_24px_60px_rgba(15,27,61,0.10)]">
              <div className="flex items-center justify-between gap-3 border-b border-[#E4E7F0] pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                  <LifeBuoy aria-hidden="true" className="h-4 w-4 text-[#5638C4]" />
                  Support status
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C98B] bg-[#FFF9EC] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#946200]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C98A0A]" aria-hidden="true" />
                  Limited
                </span>
              </div>
              <div className="mt-5 flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#F7F8FC] text-[#6B7694]">
                  <MailX aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-base font-semibold">Direct messages are not connected</h2>
                  <p className="mt-1 text-sm leading-6 text-[#596580]">
                    No message is collected or sent from this page. It stays honest until a verified
                    support destination and a responsible response process are configured.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-2.5 rounded-[10px] border border-[#F0DCAE] bg-[#FFFBF2] p-3 text-xs leading-5 text-[#7A5200]">
                <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                <p>A support request will never leave this website through a placeholder form.</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="routes-title" className="bg-white py-14 min-[900px]:py-20">
          <div className="mx-auto max-w-[1180px] px-5 min-[700px]:px-12">
            <div className="grid gap-6 border-b border-[#E4E7F0] pb-8 min-[900px]:grid-cols-[0.9fr_1.1fr] min-[900px]:items-end">
              <div>
                <ChapterLabel>Where to go</ChapterLabel>
                <h2
                  id="routes-title"
                  className="mt-4 max-w-[520px] text-[32px] font-bold leading-[1.1] tracking-[-0.035em] min-[700px]:text-[42px]"
                >
                  Four routes, no dead ends.
                </h2>
              </div>
              <p className="max-w-[500px] text-sm leading-6 text-[#596580] min-[900px]:justify-self-end">
                Each route points at a page that is implemented and maintained. If something is not
                listed here, it is not an official support channel yet.
              </p>
            </div>

            <div className="mt-8 grid gap-4 min-[700px]:grid-cols-2">
              {routes.map(({ icon: Icon, title, body, href, action }) => (
                <Link
                  key={title}
                  href={href}
                  className="group flex flex-col justify-between rounded-[16px] border border-[#E4E7F0] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#C8BDFB] hover:shadow-[0_16px_36px_rgba(15,27,61,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]"
                >
                  <div>
                    <span className="grid h-10 w-10 place-items-center rounded-[10px] border border-[#E4E7F0] bg-[#F7F8FC] text-[#5638C4] transition-colors group-hover:border-[#C8BDFB] group-hover:bg-[#F5F2FF]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#596580]">{body}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5638C4]">
                    {action}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 rounded-[16px] border border-[#E4E7F0] bg-[#F7F8FC] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-white text-[#5638C4]">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold">Account and data requests</h2>
                  <p className="mt-1 max-w-[640px] text-sm leading-6 text-[#596580]">
                    Deletion and export controls are exposed from account settings where the Platform
                    supports them. Device and billing detail lives in the dashboard.
                  </p>
                </div>
              </div>
              <Button
                asChild
                variant="outline"
                className="h-10 shrink-0 rounded-[10px] border-[#D8DDEA] bg-white px-4 text-sm font-semibold text-[#0F1B3D]"
              >
                <Link href="/dashboard/settings">Account settings</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

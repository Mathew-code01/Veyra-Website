import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Circle,
  FileText,
  Shield,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { ChapterLabel } from '@/components/marketing/product/chrome';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how VEYRA handles capture controls, account information, documents, and authentication.',
};

const privacyRows = [
  {
    data: 'Microphone audio',
    use: 'Only in a supported session after you enable microphone access.',
    handling: 'Depends on the selected processing mode.',
    control: 'Pause or stop from Desktop.',
  },
  {
    data: 'Screen content',
    use: 'Limited to a selected window or display in supported sessions.',
    handling: 'Depends on the selected processing mode.',
    control: 'Off until enabled.',
  },
  {
    data: 'CVs and documents',
    use: 'May be used as answer context when you authorize access.',
    handling: 'Storage and processing vary by configuration.',
    control: 'Review and manage in Desktop where available.',
  },
  {
    data: 'Provider API keys',
    use: 'Used with supported providers you configure.',
    handling: 'Review the current details in Desktop provider settings.',
    control: 'Provider usage follows your provider account and terms.',
  },
  {
    data: 'Account and billing',
    use: 'Sign-in, entitlements, subscriptions, devices, and usage.',
    handling: 'Managed by the VEYRA Platform.',
    control: 'Manage from your account pages.',
  },
];

const captureStates = [
  { label: 'Mic on', style: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
  { label: 'Screen off', style: 'border-[#E4E7F0] bg-white text-[#596580]' },
  { label: 'Paused', style: 'border-amber-200 bg-amber-50 text-amber-800' },
  { label: 'Blocked by system', style: 'border-red-200 bg-red-50 text-red-700' },
];

function CaptureStates() {
  return (
    <div className="mt-6 flex flex-wrap gap-2" aria-label="Illustrative capture states">
      <p className="w-full text-[11px] font-medium text-[#9AA1B8]">
        Illustrative states — not an active session
      </p>
      {captureStates.map(({ label, style }) => (
        <span
          key={label}
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${style}`}
        >
          <Circle aria-hidden="true" className="h-2 w-2 fill-current" />
          {label}
        </span>
      ))}
      <span className="sr-only">These are examples, not a live capture status.</span>
    </div>
  );
}

function DataHandlingTable() {
  return (
    <>
      <div className="hidden overflow-hidden rounded-[14px] border border-[#E4E7F0] bg-white lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] table-fixed text-left">
            <thead className="bg-[#F7F8FC] text-xs font-semibold text-[#6B7694]">
              <tr>
                <th scope="col" className="w-[170px] px-4 py-3">Data</th>
                <th scope="col" className="px-4 py-3">When it is used</th>
                <th scope="col" className="w-[250px] px-4 py-3">Handling</th>
                <th scope="col" className="w-[220px] px-4 py-3">Your control</th>
              </tr>
            </thead>
            <tbody>
              {privacyRows.map((row) => (
                <tr key={row.data} className="border-t border-[#E4E7F0] align-top">
                  <th scope="row" className="px-4 py-4 text-sm font-semibold text-[#0F1B3D]">
                    {row.data}
                  </th>
                  <td className="px-4 py-4 text-sm leading-6 text-[#596580]">{row.use}</td>
                  <td className="px-4 py-4 text-sm leading-6 text-[#596580]">{row.handling}</td>
                  <td className="px-4 py-4 text-sm leading-6 text-[#596580]">{row.control}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-3 lg:hidden">
        {privacyRows.map((row) => (
          <article key={row.data} className="rounded-[14px] border border-[#E4E7F0] bg-white p-4">
            <h3 className="text-sm font-semibold text-[#0F1B3D]">{row.data}</h3>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="font-medium text-[#0F1B3D]">When it is used</dt>
                <dd className="mt-1 leading-6 text-[#596580]">{row.use}</dd>
              </div>
              <div>
                <dt className="font-medium text-[#0F1B3D]">Handling</dt>
                <dd className="mt-1 leading-6 text-[#596580]">{row.handling}</dd>
              </div>
              <div>
                <dt className="font-medium text-[#0F1B3D]">Your control</dt>
                <dd className="mt-1 leading-6 text-[#596580]">{row.control}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}

const policySections = [
  {
    icon: Shield,
    title: 'Documents and recordings',
    body:
      'CVs, interview recordings, and private documents are not stored centrally by default. Backup is opt-in with explicit consent and user-controlled retention.',
  },
  {
    icon: FileText,
    title: 'Account data',
    body:
      'Your email, profile, subscription, credits, devices, and usage are managed by the VEYRA Platform. You can request account deletion and data export from your account settings.',
  },
  {
    icon: UserCheck,
    title: 'Authentication',
    body:
      'Sign-in is handled through Supabase Auth (email/password or OAuth). Session tokens are managed in secure cookies and never stored in localStorage.',
  },
];

export default function PrivacyPage() {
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
          <div className="relative mx-auto grid max-w-[1180px] gap-12 px-5 min-[700px]:px-12 min-[1000px]:grid-cols-[1.05fr_0.95fr] min-[1000px]:items-center">
            <div>
              <ChapterLabel>Privacy / Capture and control</ChapterLabel>
              <h1 className="mt-5 max-w-[600px] text-balance text-[40px] font-bold leading-[1.03] tracking-[-0.04em] min-[700px]:text-[54px]">
                Capture is never silent.
              </h1>
              <p className="mt-5 max-w-[560px] text-[16px] leading-[1.7] text-[#3B4766]">
                In supported Desktop sessions, VEYRA shows when microphone or screen capture is
                active. You can pause or stop capture; available controls depend on your release and
                configuration.
              </p>
              <CaptureStates />
              <div className="mt-7 flex flex-col gap-3 min-[560px]:flex-row">
                <Link href="/features#privacy-controls" className="w-full min-[560px]:w-auto">
                  <Button
                    size="lg"
                    className="h-12 w-full bg-[#6B4FE0] px-6 text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(107,79,224,0.24)] hover:bg-[#5638C4] min-[560px]:w-auto"
                  >
                    See privacy controls <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/terms" className="w-full min-[560px]:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-12 w-full border-[#D8DDEA] bg-white px-6 text-[15px] font-semibold text-[#0F1B3D] hover:border-[#6B4FE0] hover:text-[#5638C4] min-[560px]:w-auto"
                  >
                    Terms of service
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[26px] bg-[radial-gradient(ellipse_at_50%_20%,rgba(107,79,224,0.16),transparent_68%)] blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[18px] border border-[#DDE1EC] bg-white shadow-[0_26px_66px_rgba(15,27,61,0.16)]">
                <div className="flex items-center justify-between gap-3 border-b border-[#E4E7F0] bg-[#F7F8FC] px-4 py-2.5">
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                    <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                    <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6B7694]">
                    Permissions · captured UI
                  </span>
                </div>
                <Image
                  src="/images/desktop/settings-privacy.png"
                  alt="Captured VEYRA Desktop privacy settings showing microphone, screen and notification permissions"
                  width={1440}
                  height={960}
                  priority
                  unoptimized
                  className="h-auto w-full"
                />
              </div>
              <div className="absolute -bottom-5 left-4 flex max-w-[270px] items-start gap-3 rounded-[12px] border border-[#E4E7F0] bg-white p-3.5 shadow-[0_16px_38px_rgba(15,27,61,0.16)] min-[560px]:left-6">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#F5F2FF] text-[#5638C4]">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs font-semibold">No silent capture</span>
                  <span className="mt-0.5 block text-[11px] leading-4 text-[#6B7694]">
                    Permissions are visible before a session starts.
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="data-handling-title" className="bg-white py-14 min-[900px]:py-20">
          <div className="mx-auto max-w-[1180px] px-5 min-[700px]:px-12">
            <div className="mb-7 flex flex-col gap-4 border-b border-[#E4E7F0] pb-7 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between">
              <div>
                <ChapterLabel>At a glance</ChapterLabel>
                <h2
                  id="data-handling-title"
                  className="mt-4 max-w-[560px] text-[30px] font-bold leading-[1.12] tracking-[-0.03em] min-[700px]:text-[38px]"
                >
                  Data handling and your controls.
                </h2>
              </div>
              <p className="max-w-[430px] text-sm leading-6 text-[#596580]">
                What each category is used for, how it is handled, and where you can act on it. Detail
                can vary by operating mode and configuration.
              </p>
            </div>
            <DataHandlingTable />
          </div>
        </section>

        <section aria-label="Policy details" className="bg-[#F7F8FC] py-14 min-[900px]:py-20">
          <div className="mx-auto max-w-[1180px] px-5 min-[700px]:px-12">
            <div className="flex items-start gap-3 rounded-[14px] border border-[#F0DCAE] bg-[#FFFBF2] p-4 text-sm leading-6 text-[#7A5200]">
              <Shield aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                This is a product summary; final legal wording requires review. VEYRA makes no
                security certification, independent audit, or regulatory compliance claims here.
                Data handling can vary by operating mode and configuration.
              </p>
            </div>

            <div className="mt-8 grid gap-4 min-[900px]:grid-cols-3">
              {policySections.map(({ icon: Icon, title, body }) => (
                <article key={title} className="rounded-[16px] border border-[#E4E7F0] bg-white p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-[#F5F2FF] text-[#5638C4]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 text-lg font-semibold tracking-tight">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#596580]">{body}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="h-11 rounded-[10px] bg-[#6B4FE0] px-5 text-sm font-semibold text-white hover:bg-[#5638C4]">
                <Link href="/live-copilot">
                  Explore Live Copilot controls
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-[10px] border-[#D8DDEA] bg-white px-5 text-sm font-semibold text-[#0F1B3D]"
              >
                <Link href="/contact">Support status</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

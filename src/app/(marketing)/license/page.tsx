import type { Metadata } from 'next';
import { Fragment } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CircleAlert,
  FileText,
  Globe,
  LifeBuoy,
  Package,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { ChapterLabel } from '@/components/marketing/product/chrome';

export const metadata: Metadata = {
  title: 'Licence & third-party notices',
  description:
    'Licence terms, copyright and third-party component notices for VEYRA Desktop Early Access builds, including signing status and support routes.',
};

const CURRENT_BETA = '0.5.8-beta.2';
const RELEASES_URL = 'https://github.com/Mathew-code01/Veyra/releases';
const WEBSITE_URL = 'https://veyra-al.vercel.app';

const thirdPartyComponents = [
  {
    group: 'Application runtime',
    items: [
      ['Electron', 'MIT'],
      ['Chromium (bundled by Electron)', 'BSD-3-Clause and other open-source licences'],
      ['Node.js (bundled by Electron)', 'MIT'],
      ['better-sqlite3', 'MIT'],
      ['drizzle-orm', 'Apache-2.0'],
    ],
  },
  {
    group: 'User interface',
    items: [
      ['React and React DOM', 'MIT'],
      ['React Router', 'MIT'],
      ['TanStack Query', 'MIT'],
      ['lucide-react', 'ISC'],
      ['clsx', 'MIT'],
      ['tailwind-merge', 'MIT'],
    ],
  },
  {
    group: 'Local AI and media',
    items: [
      ['@huggingface/transformers', 'Apache-2.0'],
      ['kokoro-js', 'Apache-2.0'],
      ['onnxruntime-node', 'MIT'],
      ['sharp', 'Apache-2.0'],
    ],
  },
  {
    group: 'Desktop services',
    items: [
      ['express', 'MIT'],
      ['cors', 'MIT'],
      ['helmet', 'MIT'],
      ['express-rate-limit', 'MIT'],
      ['zod', 'MIT'],
      ['dotenv', 'BSD-2-Clause'],
      ['electron-store', 'MIT'],
      ['electron-updater', 'MIT'],
      ['systeminformation', 'MIT'],
    ],
  },
] as const;

const sections = [
  {
    id: 'application-licence',
    icon: Scale,
    title: 'VEYRA Desktop licence',
    paragraphs: [
      'VEYRA Desktop is proprietary software. Copyright © 2026 VEYRA. All rights reserved.',
      'The desktop repository does not grant an open-source licence for VEYRA’s own source code, and its package metadata is marked UNLICENSED. The build scripts, brand assets and application code are not offered under a permissive licence merely because a package is free to download.',
      'Installing or using VEYRA Desktop does not transfer ownership. No right is granted to copy, modify, redistribute, sublicense, rent, or reverse engineer the application, except where applicable law cannot exclude that right. Use of the website, account features and hosted services is governed by the Terms of Service.',
    ],
  },
  {
    id: 'version',
    icon: FileText,
    title: 'Which build this covers',
    paragraphs: [
      `This page accompanies the VEYRA Desktop Early Access build currently published on the Download page. At the time of writing that build is ${CURRENT_BETA}.`,
      'Each release is produced from a single tagged commit and is described by the release-manifest.json attached to that GitHub Release. The manifest records the tag, package names, platforms, architectures, sizes and SHA-256 hashes. If a package name or version does not match the manifest, it is not the build described here.',
      'Older Early Access packages remain available for reference. Their licence terms are the same, but their known issues and signing status may differ from the current build.',
    ],
  },
  {
    id: 'third-party',
    icon: Package,
    title: 'Third-party components',
    paragraphs: [
      'VEYRA Desktop bundles open-source components. Each component remains under its own licence and copyright, and those licences continue to apply to that component. The table below lists the main runtime components and their declared licence identifiers.',
      'Where a bundled package includes a licence file, that file is retained inside the package. Build-only tooling such as Electron Builder, Vite, Vitest, Playwright, ESLint and TypeScript is used to produce the release but is not part of the installed application runtime.',
      'Nothing in this page limits rights you already have under a third-party licence, including any requirement to provide source code for components licensed under such terms.',
    ],
  },
  {
    id: 'signing',
    icon: ShieldCheck,
    title: 'Signing and platform warnings',
    paragraphs: [
      'The current Early Access Windows packages are not code-signed. Windows SmartScreen may therefore warn that the publisher is unrecognised, and the file’s publisher identity is not verified. The release manifest records whether the Windows packages were signed.',
      'macOS and Linux packages may also be unsigned or unnotarised, depending on the release. macOS Gatekeeper may block first launch, and Linux packages may require you to mark an AppImage as executable.',
      'Do not disable SmartScreen, Gatekeeper or other operating-system protections to force an install. Verify the SHA-256 checksum against the published manifest and only install a package you obtained from the official release page. If you are unsure about a file, do not run it.',
      'This page states the signing status of the build honestly. It is not a code-signing certificate, it does not make an unsigned package trusted, and it does not verify the publisher identity of any file you download. Only the operating system’s own signature check can do that, and it reports these builds as unsigned.',
    ],
  },
  {
    id: 'support',
    icon: LifeBuoy,
    title: 'Support and contact',
    paragraphs: [
      'Support is currently limited. The contact page lists the routes that are live today; it does not run a placeholder message form and does not promise a response channel that has not been configured.',
      'For release-specific problems, include the build version, operating system, package name and any error message. Security concerns should not be posted publicly with exploit details.',
    ],
  },
  {
    id: 'website',
    icon: Globe,
    title: 'Website and copyright',
    paragraphs: [
      `The VEYRA website at ${WEBSITE_URL} is a separate hosted service. Its text, design, brand marks and code are also copyright © 2026 VEYRA unless a page states otherwise.`,
      'The VEYRA name and mark are used to identify this product. This page makes no claim of trademark registration, certification, regulatory approval or third-party endorsement.',
      'If you believe content in a release infringes your rights, contact us through the support routes with the package name, version and the material concerned.',
    ],
  },
] as const;

export default function LicensePage() {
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
              <ChapterLabel>Legal / Licence &amp; notices</ChapterLabel>
              <h1 className="mt-5 max-w-[700px] text-balance text-[40px] font-bold leading-[1.03] tracking-[-0.04em] min-[700px]:text-[54px]">
                What you are installing, in plain terms.
              </h1>
              <p className="mt-5 max-w-[580px] text-[16px] leading-[1.7] text-[#3B4766]">
                Licence, copyright and third-party notices for VEYRA Desktop Early Access. This page
                describes the build that is actually published, including its unsigned status.
              </p>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-[#6B7694]">
                Current Early Access build · {CURRENT_BETA}
              </p>
            </div>

            <aside className="rounded-[16px] border border-[#E4E7F0] bg-white p-5 shadow-[0_18px_44px_rgba(15,27,61,0.07)]">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[#FFF6E5] text-[#946200]">
                  <CircleAlert aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold">Read the signing note first</h2>
                  <p className="mt-1 text-xs leading-5 text-[#596580]">
                    This beta is unsigned. Windows may warn that the publisher is unrecognised. Verify
                    the checksum from the release manifest; do not turn off operating-system security.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="bg-white py-14 min-[900px]:py-20">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 min-[700px]:px-12 min-[1000px]:grid-cols-[240px_minmax(0,1fr)] min-[1000px]:gap-16">
            <nav aria-label="Licence contents" className="hidden min-[1000px]:block">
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
                    Need the account and acceptable-use rules instead?
                  </p>
                  <Link
                    href="/terms"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5638C4] hover:text-[#3F259E]"
                  >
                    Terms of service <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </nav>

            <div className="min-w-0">
              <div className="space-y-12">
                {sections.map(({ id, icon: Icon, title, paragraphs }, index) => (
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
                      {paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-[15px] leading-7 text-[#596580]">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {id === 'third-party' && (
                      <div className="mt-6 overflow-hidden rounded-[14px] border border-[#E4E7F0]">
                        <table className="w-full border-collapse text-left text-sm">
                          <caption className="sr-only">
                            Main third-party runtime components and their licence identifiers
                          </caption>
                          <thead className="bg-[#F7F8FC] text-xs uppercase tracking-[0.08em] text-[#6B7694]">
                            <tr>
                              <th scope="col" className="px-4 py-3 font-semibold">
                                Component
                              </th>
                              <th scope="col" className="px-4 py-3 font-semibold">
                                Licence
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {thirdPartyComponents.map(({ group, items }) => (
                              <Fragment key={group}>
                                <tr className="border-t border-[#E4E7F0] bg-[#FBFAFF]">
                                  <th
                                    scope="colgroup"
                                    colSpan={2}
                                    className="px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#6B7694]"
                                  >
                                    {group}
                                  </th>
                                </tr>
                                {items.map(([name, licence]) => (
                                  <tr key={name} className="border-t border-[#EDF0F6]">
                                    <td className="px-4 py-2.5 font-medium text-[#2A3555]">{name}</td>
                                    <td className="px-4 py-2.5 text-[#596580]">{licence}</td>
                                  </tr>
                                ))}
                              </Fragment>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              <div className="mt-14 flex flex-col gap-4 rounded-[16px] border border-[#D6CBFF] bg-[#F5F2FF] p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-base font-semibold">Check the actual release</h2>
                  <p className="mt-1 text-sm leading-6 text-[#596580]">
                    Package names, hashes and signing status live in the manifest attached to the
                    release.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                  <Button
                    asChild
                    className="h-10 rounded-[10px] bg-[#6B4FE0] px-4 text-sm font-semibold text-white hover:bg-[#5638C4]"
                  >
                    <a href={RELEASES_URL} target="_blank" rel="noreferrer">
                      Open releases
                    </a>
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

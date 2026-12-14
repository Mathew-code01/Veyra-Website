import Link from 'next/link';
import { VeyraLogo } from '@/components/marketing/logo';

const FOOTER_GROUPS = [
  {
    title: 'Product',
    links: [
      { href: '/features', label: 'Features' },
      { href: '/live-copilot', label: 'Live Copilot' },
      { href: '/ai-configuration', label: 'AI configuration' },
      { href: '/features#practice-studio', label: 'Practice Studio' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/download', label: 'Download' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '/how-it-works', label: 'How it works' },
      { href: '/use-cases', label: 'Use cases' },
      { href: '/faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About VEYRA' },
      { href: '/contact', label: 'Contact & support' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/terms', label: 'Terms of service' },
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/license', label: 'Licence & notices' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1330] text-slate-300">
      <div className="mx-auto max-w-[1440px] px-5 py-14 min-[700px]:px-12 min-[700px]:py-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 min-[700px]:grid-cols-4 min-[1100px]:grid-cols-[minmax(260px,1.6fr)_repeat(4,minmax(120px,1fr))] min-[1100px]:gap-10">
          <div className="col-span-2 min-[1100px]:col-span-1">
            <Link href="/" aria-label="VEYRA home" className="mb-4 inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <VeyraLogo size="sm" />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">VEYRA</span>
            </Link>
            <p className="max-w-xs text-sm leading-6 text-slate-400">
              Privacy-first interview preparation and optional Desktop guidance, with capture under your control.
            </p>
            <p className="mt-6 text-xs text-slate-500">
              © {new Date().getFullYear()} VEYRA. All rights reserved.
            </p>
          </div>

          {FOOTER_GROUPS.map(({ title, links }) => (
            <nav key={title} aria-label={`${title} links`}>
              <h2 className="mb-4 text-sm font-semibold text-white">{title}</h2>
              <ul className="space-y-3 text-sm text-slate-400">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="veyra-link-underline transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A85F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 min-[700px]:flex-row min-[700px]:items-center min-[700px]:justify-between">
          <p>Windows · macOS · Linux Desktop Application</p>
          <p>Capture is off by default. Candidate context stays distinct from AI suggestions.</p>
        </div>
      </div>
    </footer>
  );
}

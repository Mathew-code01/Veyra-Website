import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { DownloadOptions } from './DownloadOptions';
import { getLatestDesktopRelease } from '@/lib/releases/desktop-release';

export const metadata: Metadata = {
  title: 'Download VEYRA Desktop',
  description: 'Download VEYRA Desktop for Windows, macOS, or Linux. Installation is free; choose the AI access mode that works for you.',
};

export const revalidate = 300;

export default async function DownloadPage() {
  const release = await getLatestDesktopRelease();
  const releasesUrl = `https://github.com/${process.env.VEYRA_DESKTOP_REPOSITORY ?? 'Mathew-code01/Veyra'}/releases`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section className="border-b border-border bg-white py-12 md:py-16">
          <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">VEYRA Desktop</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-veyra-navy md:text-4xl">Private interview preparation, on your desktop</h1>
            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">Download and install VEYRA without a paid account. Choose local models, a supported provider with your own key, or eligible VEYRA cloud access after setup.</p>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <DownloadOptions release={release} releasesUrl={releasesUrl} />
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-xl border border-border bg-white p-5"><h2 className="font-semibold text-veyra-navy">Windows</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Use the NSIS installer for standard in-app updates. The portable executable is available for manual updates and does not use the installer updater.</p></article>
              <article className="rounded-xl border border-border bg-white p-5"><h2 className="font-semibold text-veyra-navy">macOS</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Choose the matching Intel or Apple Silicon package. Unsigned releases may require an extra macOS confirmation and are identified before download.</p></article>
              <article className="rounded-xl border border-border bg-white p-5"><h2 className="font-semibold text-veyra-navy">Linux</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Choose AppImage for a portable application, DEB for Debian-based distributions, or RPM for Fedora and compatible systems. Package-manager updates follow your distribution's normal process.</p></article>
            </div>
          </div>
        </section>

        <section className="bg-secondary/40 py-10 md:py-12">
          <div className="mx-auto flex max-w-5xl flex-col gap-5 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-veyra-indigo" /><p className="max-w-2xl text-sm leading-6 text-muted-foreground">The updater uses published GitHub Release metadata over HTTPS. Package signing depends on the operating system and release credentials. Check the release notes and verify the SHA-256 value when required by your installation process.</p></div>
            <div className="flex flex-wrap gap-3"><Button asChild><Link href="/how-it-works">How VEYRA works <ArrowRight className="h-4 w-4" /></Link></Button><Button asChild variant="outline"><Link href="/privacy">Privacy details</Link></Button></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

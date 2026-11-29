import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ArrowRight, Monitor, ShieldCheck, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'About',
  description: 'Why VEYRA is a privacy-first desktop interview copilot built around candidate context.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section aria-labelledby="about-title" className="border-b border-border bg-white py-12 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[minmax(0,1fr)_420px] lg:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">About VEYRA</p>
              <h1 id="about-title" className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-veyra-navy md:text-5xl">
                Interview support should be grounded in the candidate.
              </h1>
            </div>
            <p className="max-w-xl self-end text-base leading-7 text-muted-foreground md:text-lg">
              VEYRA is a desktop-first interview system for preparation, context, and optional live guidance.
              It separates what you confirm about your experience from what AI suggests.
            </p>
          </div>
        </section>

        <section aria-labelledby="principles-title" className="bg-secondary/30 py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">Product principles</p>
              <h2 id="principles-title" className="mt-3 text-2xl font-bold tracking-tight text-veyra-navy md:text-3xl">
                One system, three clear boundaries
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { icon: ShieldCheck, title: 'Capture stays visible', body: 'Microphone and screen capture remain under user control, with active states and pause or stop controls.' },
                { icon: Sparkles, title: 'Evidence stays distinct', body: 'Candidate context and AI-generated suggestions are visually and functionally separated.' },
                { icon: Monitor, title: 'Desktop owns the session', body: 'Live capture and practice run in the Desktop application. This website provides information, account access, and the download path.' },
              ].map(({ icon: Icon, title, body }) => (
                <article key={title} className="rounded-2xl border border-border bg-white p-6">
                  <Icon aria-hidden="true" className="h-5 w-5 text-veyra-indigo" />
                  <h3 className="mt-5 text-lg font-semibold text-veyra-navy">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-2xl border border-border bg-veyra-navy px-6 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold">Understand the full experience</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200">
                Explore features, session controls, AI configuration, and privacy choices before using Desktop.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="bg-white text-veyra-navy hover:bg-[#F5F2FF]">
                <Link href="/features">Explore features</Link>
              </Button>
              <Button asChild variant="outline" className="border-white/40 text-white hover:bg-white/10">
                <Link href="/contact">
                  Contact support <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import Link from 'next/link';
import { ArrowDown, ArrowRight, BookOpen, Download, LockKeyhole, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { FAQContent } from '@/components/marketing/faq-content';

export const metadata = {
  title: 'FAQ',
  description: 'Clear answers about VEYRA Desktop, interview practice, AI modes, privacy, capture and setup.',
};

const topics = [
  { icon: BookOpen, title: 'Getting started', detail: 'Desktop setup and interview practice', href: '/how-it-works' },
  { icon: LockKeyhole, title: 'Privacy & capture', detail: 'What VEYRA can access and when', href: '/privacy' },
  { icon: Download, title: 'Desktop availability', detail: 'Check verified release information', href: '/download' },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header theme="dark" />
      <main>
        <section aria-labelledby="faq-title" className="relative isolate overflow-hidden border-b border-border bg-veyra-navy text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-50">
            <div className="absolute -right-24 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/10" />
            <div className="absolute -right-8 -top-24 h-[20rem] w-[20rem] rounded-full border border-white/10" />
            <div className="absolute bottom-0 right-[15%] h-px w-[35rem] rotate-[-24deg] bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          </div>
          <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 md:pb-24 md:pt-36 lg:grid-cols-[1.15fr_.85fr] lg:items-end lg:gap-20">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">
                <span className="h-px w-7 bg-indigo-300" /> VEYRA guide
              </p>
              <h1 id="faq-title" className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
                Good questions deserve <span className="text-indigo-200">clear answers.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/70 md:text-lg">
                Learn how the Desktop workspace, AI modes and privacy controls work before your first session.
              </p>
              <a href="#answers" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Browse answers <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <div className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-sm font-medium text-white/80">A quick orientation</span>
                <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-200">Product guide</span>
              </div>
              <p className="mt-5 text-2xl font-medium leading-snug tracking-tight">One workspace for practice and live interview support.</p>
              <p className="mt-3 text-sm leading-6 text-white/60">VEYRA runs in its Desktop app. Choose a supported AI mode, bring the context you want to use, and stay in control of capture and privacy settings.</p>
              <div className="mt-6 flex flex-wrap gap-2" aria-label="Topics covered">
                {['Desktop app', 'AI modes', 'Your context', 'Privacy controls'].map((topic) => (
                  <span key={topic} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/70">{topic}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="answers" aria-label="Frequently asked questions" className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-20">
            <div className="min-w-0">
              <div className="mb-7 max-w-[820px]">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">Browse by topic</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-veyra-navy sm:text-3xl">Answers about using VEYRA</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">Search the guide or choose a topic to find details on setup, privacy, local models and account questions.</p>
              </div>
              <FAQContent />
            </div>

            <aside className="lg:pt-1">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Useful next steps</p>
              <div className="mt-4 divide-y divide-border border-y border-border">
                {topics.map(({ icon: Icon, title, detail, href }) => (
                  <Link key={title} href={href} className="group flex gap-3 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-veyra-indigo" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-veyra-navy">{title}</span>
                      <span className="mt-1 block text-xs leading-5 text-muted-foreground">{detail}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-veyra-indigo" />
                  </Link>
                ))}
              </div>
              <div className="mt-8 rounded-xl bg-secondary/50 p-5">
                <MessageCircle aria-hidden="true" className="h-5 w-5 text-veyra-indigo" />
                <h3 className="mt-3 text-sm font-semibold text-veyra-navy">Still stuck?</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">Check what support is currently verified, including account and desktop availability.</p>
                <Button asChild variant="outline" size="sm" className="mt-4">
                  <Link href="/contact">Support status <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
                </Button>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

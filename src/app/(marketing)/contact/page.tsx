import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, CircleAlert, Mail, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Contact',
  description: 'Verified VEYRA support options and the current status of support availability.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section aria-labelledby="contact-title" className="border-b border-border bg-white py-12 md:py-16">
          <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">VEYRA support</p>
            <h1 id="contact-title" className="mt-3 text-3xl font-bold tracking-tight text-veyra-navy md:text-4xl">
              Find the right answer
            </h1>
            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
              Start with product and account answers while a verified support destination is prepared.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-5 lg:px-8">
            <article className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8" aria-labelledby="support-status">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-veyra-indigo/10 text-veyra-indigo">
                <Mail aria-hidden="true" className="h-5 w-5" />
              </div>
              <h2 id="support-status" className="text-xl font-semibold text-veyra-navy">
                Direct support messages are not connected
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                This page does not collect or send a message. It remains honest until a verified support
                destination and responsible response process are configured.
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                <CircleAlert aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
                <p>No support request will leave this website through a placeholder form.</p>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link href="/faq">
                    <MessageCircle aria-hidden="true" className="h-4 w-4" /> Read the FAQ
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/dashboard">Open account dashboard</Link>
                </Button>
              </div>
            </article>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-xl border border-border bg-secondary/30 p-5">
                <h2 className="text-sm font-semibold text-veyra-navy">Account and billing</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Account, subscription, device, and billing questions are documented through the account areas and pricing page.
                </p>
              </article>
              <article className="rounded-xl border border-border bg-secondary/30 p-5">
                <h2 className="text-sm font-semibold text-veyra-navy">Desktop availability</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  The Download page shows only verified installer availability. It does not infer support for an operating system.
                </p>
              </article>
            </div>

            <div className="mt-8 flex justify-end">
              <Link
                href="/privacy"
                className="inline-flex items-center gap-2 text-sm font-semibold text-veyra-indigo hover:text-veyra-violet"
              >
                Review privacy controls <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
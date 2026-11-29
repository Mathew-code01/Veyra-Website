import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { FAQContent } from '@/components/marketing/faq-content';

export const metadata = {
  title: 'FAQ',
  description: 'Verified answers about VEYRA Desktop, AI providers, privacy, capture, pricing, and account setup.',
};

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section aria-labelledby="faq-title" className="border-b border-border bg-white py-12 md:py-16">
          <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">FAQ</p>
            <h1 id="faq-title" className="mt-3 text-3xl font-bold tracking-tight text-veyra-navy md:text-4xl">
              Answers, grounded in the product
            </h1>
            <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
              Search VEYRA capabilities, privacy controls, setup, pricing, and local model options.
            </p>
          </div>
        </section>

        <section className="bg-secondary/30 py-12 md:py-16">
          <div className="px-5 lg:px-8">
            <FAQContent />
            <div className="mx-auto mt-8 flex max-w-[820px] flex-col gap-5 rounded-xl border border-border bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-sm font-semibold text-veyra-navy">Still have a product question?</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Contact availability is honest and clearly separated from the FAQ.
                </p>
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <Link href="/contact">
                  Contact VEYRA <ArrowRight aria-hidden="true" className="h-4 w-4" />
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


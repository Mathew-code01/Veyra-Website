import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { AiConfigurationExperience } from '@/components/marketing/ai-configuration/ai-configuration-experience';
import { MarketingCta } from '@/components/marketing/product/cta-panel';

export const metadata: Metadata = {
  title: 'AI Configuration',
  description:
    'Run VEYRA with hosted cloud credits, your own provider API keys (BYOK), or compatible local models — no paid subscription needed to install Desktop.',
};

export default function AiConfigurationPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header />
      <main>
        <AiConfigurationExperience />
        <MarketingCta
          eyebrow="Flexible AI routing"
          title={
            <>
              Keep control of your keys,
              <span className="block text-[#B9A9FF]">hardware and budget.</span>
            </>
          }
          body="Install VEYRA Desktop without entering a credit card, organize your preparation locally, and choose BYOK, local models, or hosted credits whenever ready."
          primaryLabel="Download VEYRA"
          primaryHref="/download"
          secondaryLabel="Read FAQ"
          secondaryHref="/faq"
          note="Provider support, local runtime throughput and hosted allowances vary by release build and machine hardware."
        />
      </main>
      <Footer />
    </div>
  );
}

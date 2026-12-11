import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HowItWorksHero } from '@/components/marketing/how-it-works/how-hero';
import { OnboardingJourney } from '@/components/marketing/how-it-works/onboarding-journey';
import { UnderstandingInterview } from '@/components/marketing/how-it-works/understanding-interview';
import { IntelligencePipeline } from '@/components/marketing/how-it-works/intelligence-pipeline';
import { DesktopCopilot } from '@/components/marketing/how-it-works/desktop-copilot';
import { ScenarioSwitcher } from '@/components/marketing/how-it-works/scenario-switcher';
import { ControlLedger } from '@/components/marketing/how-it-works/control-ledger';
import { MarketingCta } from '@/components/marketing/product/cta-panel';

export const metadata: Metadata = {
  title: 'How It Works',
  description:
    'Follow a VEYRA session from install and onboarding through context setup, the intelligence pipeline, the desktop copilot and the controls that stay in your hands.',
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header />
      <main>
        <HowItWorksHero />
        <OnboardingJourney />
        <UnderstandingInterview />
        <IntelligencePipeline />
        <DesktopCopilot />
        <ScenarioSwitcher />
        <ControlLedger />
        <MarketingCta
          eyebrow="See it for yourself"
          title={
            <>
              Set up once.
              <span className="block text-[#B9A9FF]">Stay in control every time.</span>
            </>
          }
          body="Install VEYRA Desktop, attach only the context you want used, and start with capture off. The walkthrough ends where the real choice begins — with you."
          primaryLabel="Download VEYRA"
          primaryHref="/download"
          secondaryLabel="Explore features"
          secondaryHref="/features"
          note="Published builds, platform support and permissions vary by release. Check the Download page for what is currently available."
        />
      </main>
      <Footer />
    </div>
  );
}

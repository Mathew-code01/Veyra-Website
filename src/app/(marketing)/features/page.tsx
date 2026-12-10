import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { FeaturesHero } from '@/components/marketing/features/features-hero';
import { SystemWideSection } from '@/components/marketing/features/system-wide';
import { ContextIntelligenceSection } from '@/components/marketing/features/context-intelligence';
import { VoiceIntelligenceSection } from '@/components/marketing/features/voice-intelligence';
import { InterviewModesSection } from '@/components/marketing/features/interview-modes';
import { CandidateMemorySection } from '@/components/marketing/features/candidate-memory';
import { AiFlexibilitySection } from '@/components/marketing/features/ai-flexibility';
import { PrivacyControlSection } from '@/components/marketing/features/privacy-control';
import { FutureCapabilitySection } from '@/components/marketing/features/future-capability';
import { MarketingCta } from '@/components/marketing/product/cta-panel';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Explore VEYRA Desktop: system-wide interview assistance, authorised screen context, candidate memory, voice, interview modes, flexible AI and visible privacy controls.',
};

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header />
      <main>
        <FeaturesHero />
        <SystemWideSection />
        <ContextIntelligenceSection />
        <VoiceIntelligenceSection />
        <InterviewModesSection />
        <CandidateMemorySection />
        <AiFlexibilitySection />
        <PrivacyControlSection />
        <FutureCapabilitySection />
        <MarketingCta
          eyebrow="Start with your context"
          title={
            <>
              Bring your own context.
              <span className="block text-[#B9A9FF]">Meet the moment.</span>
            </>
          }
          body="Install VEYRA Desktop, choose how AI runs, and keep every capture decision visible. Your preparation and your judgement stay yours."
          primaryLabel="Download VEYRA"
          primaryHref="/download"
          secondaryLabel="See how it works"
          secondaryHref="/how-it-works"
          note="No public installer is assumed by this page. The Download page shows the builds currently published for your platform."
        />
      </main>
      <Footer />
    </div>
  );
}

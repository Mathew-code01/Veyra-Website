import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/marketing/sections/hero';
import { InterviewJourneySection } from '@/components/marketing/sections/interview-journey';
import { LiveSessionStorySection } from '@/components/marketing/sections/live-session-story';
import { MidConversationSection } from '@/components/marketing/sections/mid-conversation';
import { PrivacyAdvantageSection } from '@/components/marketing/sections/privacy-advantage';
import { WorkflowLifecycleSection } from '@/components/marketing/sections/workflow-lifecycle';
import { PricingOptionsSection } from '@/components/marketing/sections/pricing-options';
import { WorkspaceShowcaseSection } from '@/components/marketing/sections/workspace-showcase';
import { FaqSplitSection } from '@/components/marketing/sections/faq-split';
import { ResponsibleUseSection } from '@/components/marketing/sections/responsible-use';
import { CTASection } from '@/components/marketing/sections/pricing-cta';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header />
      <main>
        <HeroSection />
        <InterviewJourneySection />
        <LiveSessionStorySection />
        <MidConversationSection />
        <PrivacyAdvantageSection />
        <WorkflowLifecycleSection />
        <PricingOptionsSection />
        <WorkspaceShowcaseSection />
        <FaqSplitSection />
        <ResponsibleUseSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { LiveCopilotWorkbench } from '@/components/marketing/live-copilot/live-copilot-experience';
import { MarketingCta } from '@/components/marketing/product/cta-panel';

export const metadata: Metadata = {
  title: 'Live Copilot',
  description:
    'Explore VEYRA Live Copilot: a visible, user-controlled desktop overlay that assists during interviews while keeping microphone and screen capture off by default.',
};

export default function LiveCopilotPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header />
      <main>
        <LiveCopilotWorkbench />
        <MarketingCta
          eyebrow="Desktop first"
          title={
            <>
              Calm in the overlay.
              <span className="block text-[#B9A9FF]">Grounded in your prep.</span>
            </>
          }
          body="Download VEYRA Desktop for Windows, macOS, or Linux, configure your preferred AI path, and inspect Live Copilot controls before any real session."
          primaryLabel="Download VEYRA"
          primaryHref="/download"
          secondaryLabel="Configure AI options"
          secondaryHref="/ai-configuration"
          note="All interface previews above are illustrative website demonstrations with no active microphone or screen capture."
        />
      </main>
      <Footer />
    </div>
  );
}

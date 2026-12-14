import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HomepagePremium } from '@/components/marketing/homepage-premium';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#101936]">
      <Header />
      <HomepagePremium />
      <Footer />
    </div>
  );
}

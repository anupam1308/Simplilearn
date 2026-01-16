import HeroSection from '@/components/HeroSection';
import KeyQuestion from '@/components/KeyQuestion';
import ExploreSection from '@/components/ExploreSection';
import SpeakersSection from '@/components/SpeakersSection';
import BehindCurtain from '@/components/BehindCurtain';
import AgendaSection from '@/components/AgendaSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <KeyQuestion />
      <ExploreSection />
      <SpeakersSection />
      <BehindCurtain />
      <AgendaSection />
      <Footer />
    </main>
  );
}

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductPanel from '@/components/ProductPanel';
import TrustStrip from '@/components/TrustStrip';
import LogoMarquee from '@/components/LogoMarquee';
import PlatformOverview from '@/components/PlatformOverview';
import StudioModule from '@/components/StudioModule';
import AgentsModule from '@/components/AgentsModule';
import DeveloperAPI from '@/components/DeveloperAPI';
import ResearchTimeline from '@/components/ResearchTimeline';
import SafetyGrid from '@/components/SafetyGrid';
import SignOff from '@/components/SignOff';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-[140px] pb-12">
        <Hero />
        <ProductPanel />
        <TrustStrip />
        <LogoMarquee />
        <PlatformOverview />
        <StudioModule />
        <AgentsModule />
        <DeveloperAPI />
        <ResearchTimeline />
        <SafetyGrid />
        <SignOff />
      </main>
      <Footer />
    </>
  );
}

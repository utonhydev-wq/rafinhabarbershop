import { ChatAgentWidget } from './components/ChatAgentWidget';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ReviewAndLocationSection } from './components/ReviewAndLocationSection';
import { ScheduleSection } from './components/ScheduleSection';
import { ReadingProgressBar } from './components/ScrollReveal';
import { ServicesSection } from './components/ServicesSection';
import { useLiveSchedule } from './utils/schedule';

export default function App() {
  const liveStatus = useLiveSchedule();

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#0B0B0D] text-[#F4F2EE]">
      <ReadingProgressBar />
      <Header status={liveStatus} />

      <main>
        <HeroSection status={liveStatus} />
        <ServicesSection />
        <ScheduleSection status={liveStatus} />
        <ReviewAndLocationSection />
      </main>

      <Footer />
      <ChatAgentWidget status={liveStatus} />
    </div>
  );
}

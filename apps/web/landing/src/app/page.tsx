import HeroSection from "@/components/HeroSection";
import TheProblem from "@/components/TheProblem";
import MeetOra from "@/components/MeetOra";
import LearningJourney from "@/components/LearningJourney";
import WhySatori from "@/components/WhySatori";
import VisionManifesto from "@/components/VisionManifesto";
import WaitlistSection from "@/components/WaitlistSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <HeroSection />
      <TheProblem />
      <MeetOra />
      <LearningJourney />
      <WhySatori />
      <VisionManifesto />
      <WaitlistSection />
    </main>
  );
}

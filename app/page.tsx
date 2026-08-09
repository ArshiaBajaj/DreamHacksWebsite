import VoyageShell from "@/components/hackathon/voyage/VoyageShell";
import WaveDivider from "@/components/hackathon/voyage/WaveDivider";
import Navigation from "@/components/hackathon/Navigation";
import MlhBadge from "@/components/hackathon/MlhBadge";
import HeroSection from "@/components/hackathon/HeroSection";
import EventTicket from "@/components/hackathon/EventTicket";
import StatsBanner from "@/components/hackathon/StatsBanner";
import BrandMomentSection from "@/components/hackathon/BrandMomentSection";
import IllustratedIslandMap from "@/components/hackathon/map/IllustratedIslandMap";
import FirstVoyageSection from "@/components/hackathon/FirstVoyageSection";
import CrewSection from "@/components/hackathon/CrewSection";
import TracksSection from "@/components/hackathon/TracksSection";
import MentorHarborSection from "@/components/hackathon/MentorHarborSection";
import JudgesSection from "@/components/hackathon/JudgesSection";
import ExpeditionSchedule from "@/components/hackathon/ExpeditionSchedule";
import TreasurePrizesSection from "@/components/hackathon/TreasurePrizesSection";
import AboutSection from "@/components/hackathon/AboutSection";
import TestimonialSection from "@/components/hackathon/TestimonialSection";
import EventsCTA from "@/components/hackathon/EventsCTA";
import ParentsSection from "@/components/hackathon/ParentsSection";
import SponsorReef from "@/components/hackathon/SponsorReef";
import FAQSection from "@/components/hackathon/FAQSection";
import ContactSection from "@/components/hackathon/ContactSection";
import RegisterSection, { SiteFooter } from "@/components/hackathon/RegisterSection";
import SunsetSection from "@/components/hackathon/SunsetSection";

export default function Home() {
  return (
    <VoyageShell>
      <div className="min-h-screen bg-[#eaf6fb]">
        <Navigation />
        <MlhBadge />
        <main>
          <HeroSection />
          <EventTicket />
          <StatsBanner />
          <WaveDivider from="#ffffff" to="#E8F7FC" />
          <BrandMomentSection />
          <WaveDivider from="#ffffff" to="#FFF8F0" flip />
          <IllustratedIslandMap />
          <WaveDivider from="#FFF8F0" to="#E8F7FC" flip />
          <FirstVoyageSection />
          <WaveDivider from="#E8F7FC" to="#ffffff" />
          <CrewSection />
          <WaveDivider from="#ffffff" to="#E8F7FC" flip />
          <TracksSection />
          <WaveDivider from="#ffffff" to="#E8F7FC" />
          <MentorHarborSection />
          <WaveDivider from="#E8F7FC" to="#ffffff" flip />
          <JudgesSection />
          <ExpeditionSchedule />
          <WaveDivider from="#ffffff" to="#f5f5f7" />
          <TreasurePrizesSection />
          <WaveDivider from="#f5f5f7" to="#ffffff" flip />
          <AboutSection />
          <WaveDivider from="#ffffff" to="#E8F7FC" />
          <TestimonialSection />
          <WaveDivider from="#E8F7FC" to="#ffffff" flip />
          <EventsCTA />
          <WaveDivider from="#ffffff" to="#E8F7FC" />
          <ParentsSection />
          <WaveDivider from="#E8F7FC" to="#ffffff" flip />
          <SponsorReef />
          <WaveDivider from="#ffffff" to="#E8F7FC" />
          <FAQSection />
          <WaveDivider from="#E8F7FC" to="#ffffff" flip />
          <ContactSection />
          <WaveDivider from="#ffffff" to="#0077B6" />
          <RegisterSection />
          <SunsetSection />
        </main>
        <SiteFooter />
      </div>
    </VoyageShell>
  );
}

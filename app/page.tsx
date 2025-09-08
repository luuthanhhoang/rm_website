import Header from "@/layout/header";
import HeroSection from "@/components/sections/HeroSection";
import NewsGridSection from "@/components/sections/NewsGridSection";
import NextEventsSection from "@/components/sections/NextEventsSection";
import HonorsSection from "@/components/sections/HonorsSection";
import StoreSection from "@/components/sections/StoreSection";
import CommunitySection from "@/components/sections/CommunitySection";
import MadridistasNewsSection from "@/components/sections/MadridistasNewsSection";
import StadiumSection from "@/components/sections/StadiumSection";
import SpecialFeaturesSection from "@/components/sections/SpecialFeaturesSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-white">
      <Header />
      <HeroSection />
      <NewsGridSection />
      <NextEventsSection />
      <HonorsSection />
      <StoreSection />
      <CommunitySection />
      <MadridistasNewsSection />
      <StadiumSection />
      <SpecialFeaturesSection />
      <Footer />
    </div>
  );
}

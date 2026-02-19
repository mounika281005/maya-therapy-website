import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import SupportSection from "@/components/SupportSection";
import BioSection from "@/components/BioSection";
import OfficeSection from "@/components/OfficeSection";
import FAQSection from "@/components/FAQSection";
import BackgroundSection from "@/components/BackgroundSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <SupportSection />
      <BioSection />
      <OfficeSection />
      <FAQSection />
      <BackgroundSection />
      <FinalCTA />
      <Footer />
    </>
  );
}

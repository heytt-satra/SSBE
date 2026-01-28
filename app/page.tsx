import HeroSection from "@/components/home/HeroSection";
import WhoWeAreSection from "@/components/home/WhoWeAreSection";
import ServicesPreview from "@/components/home/ServicesPreview";
import SectorsSection from "@/components/home/SectorsSection";
import ClientLogos from "@/components/home/ClientLogos";
import Testimonials from "@/components/home/Testimonials";
import ContactCTA from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <WhoWeAreSection />
      <ServicesPreview />
      <SectorsSection />
      <ClientLogos />
      <Testimonials />
      <ContactCTA />
    </div>
  );
}

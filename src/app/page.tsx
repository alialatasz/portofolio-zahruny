import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ReelsSection } from "@/components/sections/ReelsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CapabilitiesSection />
      <WorkSection />
      <ReelsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}

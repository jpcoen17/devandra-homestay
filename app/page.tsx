import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { RoomPreviewSection } from "@/components/sections/RoomPreviewSection";
import { FacilitiesSection } from "@/components/sections/FacilitiesSection";
import { WhySection } from "@/components/sections/WhySection";
import { GallerySection } from "@/components/sections/GallerySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <RoomPreviewSection />
      <FacilitiesSection />
      <WhySection />
      <GallerySection />
      <FaqSection />
      <CtaSection />
    </>
  );
}

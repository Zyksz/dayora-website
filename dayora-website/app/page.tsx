import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { VideoSection } from "@/components/video-section";
import { FeatureShowcase } from "@/components/feature-showcase";
import { HowItWorks } from "@/components/how-it-works";
import { ThemeStudio } from "@/components/theme-studio";
import { TogetherSection } from "@/components/together-section";
import { CardStudio } from "@/components/card-studio";
import { MemorySection } from "@/components/memory-section";
import { PlacesSection } from "@/components/places-section";
import { AISection } from "@/components/ai-section";
import { WidgetsSection } from "@/components/widgets-section";
import { Pricing } from "@/components/pricing";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import GradualBlur from "@/components/reactbits/GradualBlur";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VideoSection />
        <FeatureShowcase />
        <HowItWorks />
        <ThemeStudio />
        <TogetherSection />
        <CardStudio />
        <MemorySection />
        <PlacesSection />
        <AISection />
        <WidgetsSection />
        <Pricing />
        <CTASection />
      </main>
      <Footer />
      <GradualBlur target="page" position="bottom" height="4.5rem" strength={1.6} layers={6} curve="bezier" zIndex={40} />
    </>
  );
}

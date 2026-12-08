import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { FeatureShowcase } from "@/components/feature-showcase";
import { ThemeStudio } from "@/components/theme-studio";
import { TogetherSection } from "@/components/together-section";
import { MemorySection } from "@/components/memory-section";
import { AISection } from "@/components/ai-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeatureShowcase />
        <ThemeStudio />
        <TogetherSection />
        <MemorySection />
        <AISection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

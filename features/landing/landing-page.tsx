import { Navbar } from "./components/navbar";
import { HeroSection } from "./components/hero-section";
import { FoundationalPillars } from "./components/foundational-pillars";
import { ProgramsSection } from "./components/programs-section";
import { ImpactSection } from "./components/impact-section";
import { TestimonialsSection } from "./components/testimonials-section";
import { PartnersSection } from "./components/partners-section";
import { CtaSection } from "./components/cta-section";
import { Footer } from "./components/footer";

export function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 overflow-x-hidden">
        <HeroSection />
        <FoundationalPillars />
        <ProgramsSection />
        <ImpactSection />
        <TestimonialsSection />
        <PartnersSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

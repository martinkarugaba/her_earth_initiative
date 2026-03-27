import {
  HeroSection,
  PillarsSection,
  ProgramsSection,
  ImpactSection,
  TestimonialsSection,
  PartnersSection,
  CtaSection,
  Footer,
} from "@/features/landing2";

export default function Home() {
  return (
    <>
      <main className="pt-24 overflow-x-hidden">
        <HeroSection />
        <PillarsSection />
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


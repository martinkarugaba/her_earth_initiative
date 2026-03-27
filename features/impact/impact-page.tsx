import { Navbar } from "@/features/landing/components/navbar";
import { Footer } from "@/features/landing/components/footer";
import { ImpactHero } from "./components/impact-hero";
import { MetricsGrid } from "./components/metrics-grid";
import { NarrativeSection } from "./components/narrative-section";
import { ArchiveSection } from "./components/archive-section";

export function ImpactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 overflow-x-hidden">
        <ImpactHero />
        <MetricsGrid />
        <NarrativeSection />
        <ArchiveSection />
      </main>
      <Footer />
    </>
  );
}

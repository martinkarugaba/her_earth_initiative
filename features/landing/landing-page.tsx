import { RcHero } from "./components/rc-hero";
import { MissionSnapshotSection } from "./components/mission-snapshot-section";
import { RcRegionalReport } from "./components/rc-regional-report";
import { ProgramsSection } from "./components/programs-section";
import { RcCommunityMonitoring } from "./components/rc-community-monitoring";
import { ImpactSection } from "./components/impact-section";
import { TestimonialsSection } from "./components/testimonials-section";
import { PartnersSection } from "./components/partners-section";
import { CtaSection } from "./components/cta-section";

export function LandingPage() {
  return (
    <>
      <main className="pt-24 overflow-x-hidden bg-bpf-background">
        <RcHero />
        <MissionSnapshotSection />
        <RcRegionalReport />
        <ProgramsSection />
        <RcCommunityMonitoring />
        <ImpactSection />
        <TestimonialsSection />
        <PartnersSection />
        <CtaSection />
      </main>
    </>
  );
}

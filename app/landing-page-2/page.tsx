import {
  Navbar,
  HeroSection,
  ImpactMetricsSection,
  PillarsSection,
  LeadershipSection,
  CtaSection,
  SiteFooter,
} from "@/features/home";

export default function LandingPage2() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ImpactMetricsSection />
        <PillarsSection />
        <LeadershipSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}

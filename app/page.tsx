import {
  Navbar,
  HeroSection,
  ImpactMetricsSection,
  PillarsSection,
  LeadershipSection,
  CtaSection,
  SiteFooter,
} from "@/features/home";

export default function Home() {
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


import { EmpowermentHero } from "./components/empowerment-hero";
import { MethodologySection } from "./components/methodology-section";
import { ImpactSpotlight } from "./components/impact-spotlight";
import { EmpowermentCta } from "./components/empowerment-cta";

export function EmpowermentPage() {
  return (
    <>
      <main className="overflow-x-hidden">
        <EmpowermentHero />
        <MethodologySection />
        <ImpactSpotlight />
        <EmpowermentCta />
      </main>
    </>
  );
}

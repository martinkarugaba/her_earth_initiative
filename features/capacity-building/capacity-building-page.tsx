import { CapacityHero } from "./components/capacity-hero";
import { RippleStats } from "./components/ripple-stats";
import { WorkshopsGrid } from "./components/workshops-grid";
import { EmpowermentTestimonials } from "./components/empowerment-testimonials";
import { MentorshipExchange } from "./components/mentorship-exchange";
import { CapacityCta } from "./components/capacity-cta";

export function CapacityBuildingPage() {
  return (
    <>
      <main className="pt-24 overflow-hidden">
        <CapacityHero />
        <RippleStats />
        <WorkshopsGrid />
        <EmpowermentTestimonials />
        <MentorshipExchange />
        <CapacityCta />
      </main>
    </>
  );
}

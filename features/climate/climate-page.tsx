import { ClimateHero } from "./components/climate-hero";
import { ClimateStrategy } from "./components/climate-strategy";
import { ClimateMetrics } from "./components/climate-metrics";
import { ClimateTestimonial } from "./components/climate-testimonial";
import { ClimateCta } from "./components/climate-cta";

export function ClimatePage() {
  return (
    <>
      <main className="overflow-x-hidden">
        <ClimateHero />
        <ClimateStrategy />
        <ClimateMetrics />
        <ClimateTestimonial />
        <ClimateCta />
      </main>
    </>
  );
}

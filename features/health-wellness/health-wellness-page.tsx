"use client";

import { HealthHero } from "./components/health-hero";
import { HealthStats } from "./components/health-stats";
import { PillarsOfVitality } from "./components/pillars-of-vitality";
import { WellnessInMotion } from "./components/wellness-in-motion";
import { PathwaysToCare } from "./components/pathways-to-care";
import { HealthTestimonial } from "./components/health-testimonial";
import { HealthCta } from "./components/health-cta";

export function HealthWellnessPage() {
  return (
    <div className="bg-bpf-surface min-h-screen pt-24 overflow-x-hidden paper-texture">
      <HealthHero />
      <HealthStats />
      <PillarsOfVitality />
      <WellnessInMotion />
      <PathwaysToCare />
      <HealthTestimonial />
      <HealthCta />
    </div>
  );
}

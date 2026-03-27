import { OurStoryHero } from "./components/our-story-hero";
import { OurJourney } from "./components/our-journey";
import { RegionalPillars } from "./components/regional-pillars";
import { CoreValues } from "./components/core-values";
import { StoryCta } from "./components/story-cta";

export function OurStoryPage() {
  return (
    <main className="overflow-x-hidden bg-bpf-surface">
      <OurStoryHero />
      <OurJourney />
      <RegionalPillars />
      <CoreValues />
      <StoryCta />
    </main>
  );
}

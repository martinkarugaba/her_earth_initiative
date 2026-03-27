import { OurStoryHero } from "./components/our-story-hero";
import { OurJourney } from "./components/our-journey";
import { CoreValues } from "./components/core-values";
import { WomenLedLeadership } from "./components/women-led-leadership";
import { StoryTimeline } from "./components/story-timeline";
import { StoryCta } from "./components/story-cta";

export function OurStoryPage() {
  return (
    <>
      <main className="pt-24 overflow-x-hidden">
        <OurStoryHero />
        <OurJourney />
        <CoreValues />
        <WomenLedLeadership />
        <StoryTimeline />
        <StoryCta />
      </main>
    </>
  );
}

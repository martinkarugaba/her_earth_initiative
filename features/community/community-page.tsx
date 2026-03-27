import { CommunityHero } from "./components/community-hero";
import { RippleEffect } from "./components/ripple-effect";
import { PathsToCollaboration } from "./components/paths-to-collaboration";
import { CommunityStories } from "./components/community-stories";
import { MomentumCta } from "./components/momentum-cta";

export function CommunityPage() {
  return (
    <>
      <main className="pt-32 pb-16 overflow-x-hidden">
        <CommunityHero />
        <RippleEffect />
        <PathsToCollaboration />
        <CommunityStories />
        <MomentumCta />
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { OurStoryPage } from "@/features/our-story/our-story-page";

export const metadata: Metadata = {
  title: "About Us | Blessed Pillars Foundation",
  description:
    "Learn the story of Blessed Pillars Foundation and our women-led climate resilience work across Kabarole, Ntoroko, and Kyenjojo.",
};

export default function AboutPage() {
  return <OurStoryPage />;
}

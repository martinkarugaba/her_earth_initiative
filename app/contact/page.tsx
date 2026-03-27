import type { Metadata } from "next";
import { ContactPage as ContactFeaturePage } from "@/features/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact Us | Resilient Canopy Foundation",
  description:
    "Connect with our team to partner, volunteer, or support women-led climate resilience work in Western Uganda.",
};

export default function ContactPage() {
  return <ContactFeaturePage />;
}

import type { Metadata } from "next";
import { GetInvolvedPage } from "@/features/get-involved/get-involved-page";

export const metadata: Metadata = {
  title: "Get Involved | Blessed Pillars Foundation",
  description:
    "Join our mission to empower women and youth as primary architects of climate resilience across Western Uganda.",
};

export default function GetInvolvedPageRoute() {
  return <GetInvolvedPage />;
}

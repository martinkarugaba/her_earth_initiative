"use client";

import { GetInvolvedHero } from "./components/get-involved-hero";
import { VolunteerSection } from "./components/volunteer-section";
import { PartnerSection } from "./components/partner-section";
import { AdvocateSection } from "./components/advocate-section";
import { CoreCommitmentSection } from "./components/core-commitment-section";
import { ImpactCallout } from "./components/impact-callout";
import { GetInvolvedForm } from "./components/get-involved-form";

export function GetInvolvedPage() {
  return (
    <div className="bg-bpf-surface min-h-screen pt-24 overflow-x-hidden">
      <GetInvolvedHero />
      <VolunteerSection />
      <PartnerSection />
      <AdvocateSection />
      <CoreCommitmentSection />
      <ImpactCallout />
      <GetInvolvedForm />
    </div>
  );
}

import { RcInvolvedHero } from "./components/rc-involved-hero";
import { RcInvolvedImpact } from "./components/rc-involved-impact";
import { RcInvolvedVolunteer } from "./components/rc-involved-volunteer";
import { RcInvolvedCorporate } from "./components/rc-involved-corporate";
import { RcInvolvedAdvocacy } from "./components/rc-involved-advocacy";
import { RcInvolvedForm } from "./components/rc-involved-form";

export function GetInvolvedPage() {
  return (
    <main className="pt-20 bg-bpf-surface text-bpf-on-surface selection:bg-bpf-secondary-container selection:text-bpf-on-secondary-container">
      <RcInvolvedHero />
      <RcInvolvedImpact />
      <RcInvolvedVolunteer />
      <RcInvolvedCorporate />
      <RcInvolvedAdvocacy />
      <RcInvolvedForm />
    </main>
  );
}

import { DonateHero } from "./components/donate-hero";
import { DonateForm } from "./components/donate-form";
import { DonateSidebar } from "./components/donate-sidebar";
import { DonateRegionalMap } from "./components/donate-regional-map";

export function DonatePage() {
  return (
    <>
      <main className="pt-24 overflow-x-hidden bg-bpf-surface">
        <DonateHero />
        <DonateForm />
        <DonateSidebar />
        <DonateRegionalMap />
      </main>
    </>
  );
}

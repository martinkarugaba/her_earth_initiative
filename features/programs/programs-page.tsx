import { ProgramsHero } from "./components/programs-hero";
import { ProgramMitigation } from "./components/program-mitigation";
import { ProgramCbm } from "./components/program-cbm";
import { ProgramYouth } from "./components/program-youth";
import { ProgramsGrid } from "./components/programs-grid";
import { ProgramRelief } from "./components/program-relief";
import { ProgramsCta } from "./components/programs-cta";

export function ProgramsPage() {
  return (
    <main className="overflow-x-hidden bg-bpf-surface">
      <ProgramsHero />
      <ProgramMitigation />
      <ProgramCbm />
      <ProgramYouth />
      <ProgramsGrid />
      <ProgramRelief />
      <ProgramsCta />
    </main>
  );
}

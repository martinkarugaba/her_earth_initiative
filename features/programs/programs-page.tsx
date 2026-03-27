import { Navbar } from "@/features/landing/components/navbar";
import { Footer } from "@/features/landing/components/footer";
import { ProgramsHero } from "./components/programs-hero";
import { ProgramsGrid } from "./components/programs-grid";
import { ProgramsCta } from "./components/programs-cta";

export function ProgramsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-16 overflow-x-hidden">
        <ProgramsHero />
        <ProgramsGrid />
        <ProgramsCta />
      </main>
      <Footer />
    </>
  );
}

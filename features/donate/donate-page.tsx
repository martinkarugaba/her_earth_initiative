import { Navbar } from "@/features/landing/components/navbar";
import { Footer } from "@/features/landing/components/footer";
import { DonateHero } from "./components/donate-hero";
import { DonateForm } from "./components/donate-form";
import { DonateSidebar } from "./components/donate-sidebar";

export function DonatePage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <DonateHero />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7">
              <DonateForm />
            </div>
            <div className="lg:col-span-5">
              <DonateSidebar />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

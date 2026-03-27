import Image from "next/image";
import Link from "next/link";

export function CtaSection() {
  return (
    <section className="px-5 sm:px-8 lg:px-12 mb-24">
      <div className="max-w-384 mx-auto bg-bpf-primary-container rounded-40 md:rounded-48 p-8 sm:p-12 md:p-20 lg:p-24 text-center relative overflow-hidden group">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZOeSNX8ikVGdq9WAPbIuLjlcTSKi7XKhR-53iC_sxYtY03ybSjNf_ZtBpybCSdEdSc4PwGkGsHOzCqA_ZyHInHGu2cHJkgL98xUTAL0WpiAVg5z2ZyLW53rToLm9jWBfHQn_wBuHTI_brds8FvGUnkfpuLW0IsWyNPIZdGM0omDOp1NFmYPl06k_sxRTTcQ_2_aL4Fj5Fe9lJdwduDFM_wkLBr61k5KI0q5EtgM-2arfhwKtS4QfQzIq2X7nOnSv76rFY_srmKvbt"
          alt="Majestic restored forest landscape with sunlight rays"
          className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-1000"
        />
        <div className="absolute inset-0 grain-bg opacity-10" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-bpf-secondary/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-bpf-tertiary/20 rounded-full blur-[100px]" />

        <div className="relative z-10 text-bpf-on-primary">
          <h2 className="text-[clamp(2.3rem,8vw,4.75rem)] font-black mb-8 tracking-tight leading-none">
            Join the Resilient Canopy
          </h2>
          <p className="text-base sm:text-xl text-bpf-primary-fixed-dim max-w-3xl mx-auto mb-12 md:mb-16 leading-relaxed">
            Whether through a single donation or a long-term strategic partnership,
            your involvement directly scales the restoration of Western Uganda&apos;s
            critical ecosystems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center bg-bpf-secondary-fixed text-bpf-on-secondary-fixed px-10 py-4 rounded-full font-bold hover:bg-bpf-secondary-container transition-colors"
            >
              Donate Now
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-transparent border-2 border-bpf-primary-fixed text-bpf-primary-fixed px-10 py-4 rounded-full font-bold hover:bg-bpf-primary-fixed hover:text-bpf-primary transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

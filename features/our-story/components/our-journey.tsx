import Image from "next/image";

export function OurJourney() {
  return (
    <section className="py-24 md:py-32 bg-bpf-surface-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 z-20">
            <span className="text-bpf-secondary font-bold tracking-[0.18em] uppercase text-xs mb-6 block">
              Our Evolution
            </span>
            <h2 className="text-[clamp(2.75rem,7vw,5.2rem)] font-extrabold text-bpf-primary mb-10 md:mb-12 tracking-tight leading-[0.95]">
              A Response to a
              <br />
              <span className="text-bpf-secondary italic">Changing World</span>
            </h2>

            <div className="max-w-xl space-y-8">
              <div className="relative pl-8 border-l-2 border-bpf-secondary/30">
                <p className="text-xl sm:text-2xl font-medium text-bpf-primary leading-tight mb-4">
                  "Founded in 2020 during a time of global transition, Blessed Pillars emerged from a
                  vital need to protect the landscapes of Western Uganda."
                </p>
                <p className="text-bpf-on-surface-variant leading-relaxed">
                  What began as a grassroots movement in response to the COVID-19 pandemic was
                  officially registered in 2024, solidifying our commitment to fostering
                  environmental stewardship and social equity for women and girls in Kabarole,
                  Ntoroko, and Kyenjojo.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-12 pt-4">
                <div className="relative group">
                  <div className="text-6xl font-black text-bpf-secondary/10 absolute -top-8 -left-4 group-hover:text-bpf-secondary/20 transition-colors">
                    2020
                  </div>
                  <h4 className="text-xl font-bold text-bpf-primary relative z-10">Inception</h4>
                  <p className="text-sm text-bpf-on-surface-variant mt-2">
                    Started as a nonprofit dedicated to uplifting youth and women post-pandemic.
                  </p>
                </div>

                <div className="relative group">
                  <div className="text-6xl font-black text-bpf-secondary/10 absolute -top-8 -left-4 group-hover:text-bpf-secondary/20 transition-colors">
                    2024
                  </div>
                  <h4 className="text-xl font-bold text-bpf-primary relative z-10">Scale &amp; Registry</h4>
                  <p className="text-sm text-bpf-on-surface-variant mt-2">
                    Formal registration and expansion of climate-resilient programs across the region.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative mt-14 lg:mt-0">
            <div className="relative z-10 w-full aspect-[3/4] overflow-hidden editorial-shadow border-8 border-bpf-surface transform hover:rotate-2 transition-transform duration-500 rounded-[60%_40%_70%_30%/30%_60%_40%_70%]">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-t61fR0zi73oNhSphKMzyG3jeyhLxEUgw027lqSA6T46Ah3iFZXV6EW_rOj-hjAt_vzh7Tl1R43GMX-YUmPTVxoklJATMttXM35v0oGlq6Q9-5nZNwYXA3mHQi98MSlK1dWfgPpnnwYbPLks061wXwoqyEBGMvGVpFWegJJA-r_FpFnk5OnqCOP5D2N1rA5heBOaBUfKYXDs0uyfEubUZac1Ua1em92qTReN3gHzgL1ewR99B8dueCVVDkOuIw40LryB8DYdHvKt3"
                alt="Young Ugandan girls in a classroom setting, focused and empowered"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -top-12 -right-8 w-40 h-40 sm:w-48 sm:h-48 bg-bpf-secondary-container rounded-full mix-blend-multiply opacity-50" />

            <div className="absolute -bottom-16 -left-20 w-72 h-72 sm:w-80 sm:h-80 overflow-hidden opacity-40 grayscale hover:grayscale-0 transition-all duration-700 hidden lg:block rounded-[40%_60%_30%_70%/70%_30%_60%_40%]">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg0X5EmdMwLWyJ43URQRaib1QF7I6fDcZLAFxrGj6HuODQdyRC14Wqq_4b6wrNTm5ye54HQlbbzHCteHUPCDpeaJnA76jlaUoFI-cqt8gbqWiJcTDL84K_smeHwNXCpPHELOXvfQPgb9RZtFK03BorFob95i7bcOlmOU9zk2UvvYorWiAV4XvptGpsr32p_7y57UY0zqhbSTIT-gtnWldXJcSDAt3P1c-vLcKvjzgKnwz-4_QzmZlReVNycjZqpm72gsAhb5WelFOA"
                alt="Lush Ugandan rainforest canopy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
                  "BPF empowers women and young girls to lead climate mitigation initiatives in areas severely affected by floods and landslides."
                </p>
                <p className="text-bpf-on-surface-variant leading-relaxed">
                  Established in 2023 and registered in 2024, our foundation addresses gaps in local climate data through Community-Based Monitoring and women-led environmental action.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-12 pt-4">
                <div className="relative group">
                  <div className="text-6xl font-black text-bpf-secondary/10 absolute -top-8 -left-4 group-hover:text-bpf-secondary/20 transition-colors">
                    2023
                  </div>
                  <h4 className="text-xl font-bold text-bpf-primary relative z-10">Established</h4>
                  <p className="text-sm text-bpf-on-surface-variant mt-2">
                    Founded as a women-led organization to tackle climate vulnerability in the Rwenzori region.
                  </p>
                </div>

                <div className="relative group">
                  <div className="text-6xl font-black text-bpf-secondary/10 absolute -top-8 -left-4 group-hover:text-bpf-secondary/20 transition-colors">
                    2024
                  </div>
                  <h4 className="text-xl font-bold text-bpf-primary relative z-10">Registration</h4>
                  <p className="text-sm text-bpf-on-surface-variant mt-2">
                    Officially registered with Kabarole District, solidifying our mission and impact.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative mt-14 lg:mt-0">
            <div className="relative z-10 w-full aspect-[3/4] overflow-hidden editorial-shadow border-8 border-bpf-surface transform hover:rotate-2 transition-transform duration-500 rounded-[60%_40%_70%_30%/30%_60%_40%_70%]">
              <Image
                src="/images/womeninsidetraining.jpeg"
                alt="Women engaged in environmental training and empowerment sessions"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

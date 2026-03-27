import Image from "next/image";

export function ProgramsSection() {
  return (
    <section id="programs" className="mt-24 md:mt-40 max-w-[1536px] mx-auto px-5 sm:px-8 lg:px-12">
      <div className="mb-16">
        <p className="text-[11px] tracking-[0.2em] uppercase font-bold text-bpf-secondary mb-4">
          What We Do
        </p>
        <h2 className="text-[clamp(2rem,5vw,3.3rem)] font-black text-bpf-primary-container leading-tight">
          Our Core Programs
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[800px]">
        <article className="md:col-span-2 rounded-3xl p-8 md:p-10 flex flex-col justify-between group overflow-hidden relative bg-bpf-surface-container-high">
          <Image
            src="/images/women-farming.jpeg"
            alt="Sunlight filtering through a rich green forest canopy"
            fill
            className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity"
          />
          <div className="relative z-10">
            <div className="w-14 h-14 bg-bpf-secondary-container rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-bpf-on-secondary-container">thermometer_loss</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-bpf-primary mb-4">
              Climate Mitigation & Adaptation
            </h3>
            <p className="text-bpf-on-surface-variant max-w-lg leading-relaxed">
              Distributing climate-resilient seedlings and training farmers in agroforestry and sustainable land management to restore ecosystems.
            </p>
          </div>
        </article>

        <article className="rounded-3xl p-8 md:p-10 flex flex-col justify-between text-bpf-on-primary group relative overflow-hidden bg-bpf-primary-container">
          <Image
            src="/images/womenatpigsty.jpeg"
            alt="Abstract green foliage patterns"
            fill
            className="absolute inset-0 w-full h-full object-cover opacity-10"
          />
          <div className="relative z-10">
            <div className="w-14 h-14 bg-bpf-secondary rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-white">campaign</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Advocacy & Stewardship</h3>
            <p className="text-bpf-primary-fixed-dim text-sm leading-relaxed">
              Conducting grassroots awareness campaigns on climate impacts and empowering youth voices in policy dialogues.
            </p>
          </div>
        </article>

        <article className="bg-bpf-surface-container-low rounded-3xl p-8 md:p-10 flex flex-col justify-between group relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-14 h-14 bg-bpf-tertiary-fixed rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-bpf-on-tertiary-fixed">groups</span>
            </div>
            <h3 className="text-2xl font-bold text-bpf-primary mb-4">Youth & Women Empowerment</h3>
            <p className="text-bpf-on-surface-variant text-sm leading-relaxed">
              Skilling 500+ women in climate-smart agriculture and strengthening VSLAs for financial resilience against climate shocks.
            </p>
          </div>
        </article>

        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-bpf-secondary-container rounded-3xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-bpf-on-secondary-container mb-4">Environmental Education</h3>
              <p className="text-bpf-on-secondary-container/80 text-sm leading-relaxed">
                Sensitizing schools and communities on causes, effects, and local impacts of climate change in the Rwenzori region.
              </p>
            </div>
          </article>

          <article className="bg-bpf-tertiary-container rounded-3xl p-8 md:p-10 flex flex-col justify-between text-bpf-on-tertiary-container relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">Emergency Relief</h3>
              <p className="text-bpf-on-tertiary-container/80 text-sm leading-relaxed">
                Providing immediate aid and long-term recovery for communities displaced by floods and landslides.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

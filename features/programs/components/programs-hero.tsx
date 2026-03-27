import Image from "next/image";

export function ProgramsHero() {
  return (
    <header className="relative min-h-screen flex items-end pt-32 pb-20 px-8 lg:px-24 bg-bpf-surface overflow-hidden">
      <div className="absolute top-0 right-0 w-full lg:w-2/3 h-full z-0 pt-16 lg:pt-0">
        <div className="relative w-full h-full rounded-t-full overflow-hidden lg:ml-auto">
          <Image
            src="/images/womenintraining.jpeg"
            alt="Dignified portrait of African women climate leaders during a training session in Western Uganda"
            fill
            className="object-cover object-top lg:object-center"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-bpf-surface via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-bpf-surface via-bpf-surface/50 to-transparent lg:via-transparent"></div>
      </div>

      <div className="relative z-10 max-w-4xl pt-40 lg:pt-0">
        <span className="inline-block px-4 py-1 mb-6 rounded-full bg-bpf-secondary-container text-bpf-on-secondary-container font-bold tracking-widest text-xs uppercase">
          BLESSED PILLARS FOUNDATION
        </span>
        <h1 className="text-5xl md:text-8xl lg:text-9xl font-extrabold text-bpf-primary-container leading-[0.9] tracking-tighter mb-8 whitespace-pre-line">
          Regional Pillars: <br /> Our Interventions
        </h1>
        <p className="text-xl md:text-2xl text-bpf-on-surface-variant max-w-2xl leading-relaxed font-medium">
          Empowering women, girls, and youth in Western Uganda through community-led climate action and sustainable environmental initiatives.
        </p>
      </div>

      {/* Floating Metric */}
      <div className="absolute right-12 bottom-40 hidden lg:block backdrop-blur-xl bg-bpf-surface/80 p-8 rounded-[40px] shadow-2xl shadow-bpf-primary-container/10 border border-white/20 max-w-xs z-20">
        <div className="flex items-center gap-4 mb-2 text-bpf-secondary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            forest
          </span>
          <span className="font-bold text-sm tracking-widest uppercase">Ecosystem Vitality</span>
        </div>
        <div className="text-5xl font-black text-bpf-primary-container mb-1">94%</div>
        <p className="text-bpf-on-surface-variant text-sm font-medium">
          Survival rate across newly restored corridors in Kabarole.
        </p>
      </div>
    </header>
  );
}

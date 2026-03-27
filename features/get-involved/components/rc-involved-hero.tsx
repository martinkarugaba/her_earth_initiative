import Image from "next/image";

export function RcInvolvedHero() {
  return (
    <section className="relative min-h-217.5 flex items-center px-8 md:px-16 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full">
        <div className="z-10">
          <span className="inline-block px-4 py-1.5 bg-bpf-secondary-container text-bpf-on-secondary-container rounded-full text-xs font-bold tracking-widest uppercase mb-6">
            Join the Movement
          </span>
          <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-bpf-primary tracking-tighter leading-[0.9] mb-8">
            Weave Your <span className="text-bpf-secondary italic">Story</span> With Ours
          </h1>
          <p className="text-xl text-bpf-on-surface-variant leading-relaxed mb-10 max-w-xl">
            Empowering women and youth as primary architects of climate resilience across Western Uganda. Your hands can help us grow the canopy of tomorrow.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="bg-bpf-primary text-bpf-on-primary px-10 py-4 rounded-full font-bold text-lg hover:scale-95 transition-transform"
            >
              Partner with us
            </button>
            <button
              type="button"
              className="bg-bpf-surface-container-high text-bpf-on-surface px-10 py-4 rounded-full font-bold text-lg hover:bg-bpf-surface-container-highest transition-colors"
            >
              Learn how
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-t-500 arched-mask w-full aspect-4/5 bg-bpf-surface-container-low overflow-hidden shadow-2xl relative">
            <Image
              src="/images/childrenposeforaphoto.jpeg"
              alt="Young Ugandan children smiling in a community setting, representing the future BPF is building"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-bpf-tertiary-container rounded-500 pill-mask flex items-center justify-center p-6 text-center text-bpf-tertiary-fixed font-bold leading-tight transform -rotate-12">
            850+ Hectares Restored
          </div>
        </div>
      </div>
    </section>
  );
}

export function RippleEffect() {
  return (
    <section className="bg-bpf-surface-container-low py-32 rounded-[6rem] relative overflow-hidden mb-32">
      {/* Background Ripple Glow */}
      <div className="ripple-glow absolute inset-0 pointer-events-none" />

      <div className="px-8 max-w-7xl mx-auto relative text-bpf-on-surface">
        <div className="text-center mb-24">
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold mb-6">
            The <span className="italic text-bpf-primary">Ripple Effect</span>
          </h2>
          <p className="text-bpf-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed">
            One action ignites a thousand reactions. See how our community
            layers impact from roots to canopy.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1: Partner Inflow */}
          <div className="bg-bpf-surface-container-lowest p-10 leaf-card editorial-shadow relative translate-y-8">
            <div className="w-16 h-16 rounded-full bg-bpf-secondary-fixed flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-bpf-secondary text-3xl">
                hub
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-4 font-headline text-bpf-on-surface">
              Strategic Roots
            </h3>
            <p className="text-bpf-on-surface-variant mb-6 leading-relaxed">
              Partners provide the capital, tech, and specialized training that
              form the foundation of our programs.
            </p>
            <div className="pt-6 border-t border-bpf-surface-variant flex items-center justify-between">
              <span className="font-label text-[10px] uppercase tracking-widest font-bold text-bpf-outline">
                Input
              </span>
              <span className="text-bpf-primary font-bold tracking-wide">
                Resourcing
              </span>
            </div>
          </div>

          {/* Step 2: Youth Skilling */}
          <div className="bg-bpf-surface-container-lowest p-10 leaf-card-reverse editorial-shadow relative z-10">
            <div className="w-16 h-16 rounded-full bg-bpf-primary-fixed flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-bpf-primary text-3xl">
                school
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-4 font-headline text-bpf-on-surface">
              Youth Vitality
            </h3>
            <p className="text-bpf-on-surface-variant mb-6 leading-relaxed">
              Resources transform into local expertise, training the next
              generation in regenerative agriculture and resilience.
            </p>
            <div className="pt-6 border-t border-bpf-surface-variant flex items-center justify-between">
              <span className="font-label text-[10px] uppercase tracking-widest font-bold text-bpf-outline">
                Process
              </span>
              <span className="text-bpf-primary font-bold tracking-wide">
                Skilling
              </span>
            </div>
          </div>

          {/* Step 3: Resilient Community */}
          <div className="bg-bpf-surface-container-lowest p-10 leaf-card editorial-shadow relative translate-y-16">
            <div className="w-16 h-16 rounded-full bg-bpf-tertiary-fixed flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-bpf-tertiary text-3xl">
                forest
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-4 font-headline text-bpf-on-surface">
              Climate Canopy
            </h3>
            <p className="text-bpf-on-surface-variant mb-6 leading-relaxed">
              Skilled communities build autonomous systems that restore the
              planet while providing economic security.
            </p>
            <div className="pt-6 border-t border-bpf-surface-variant flex items-center justify-between">
              <span className="font-label text-[10px] uppercase tracking-widest font-bold text-bpf-outline">
                Result
              </span>
              <span className="text-bpf-primary font-bold tracking-wide">
                Restoration
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

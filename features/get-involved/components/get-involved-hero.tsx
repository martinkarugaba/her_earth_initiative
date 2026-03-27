export function GetInvolvedHero() {
  return (
    <section className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center pt-32 pb-20">
      <div className="space-y-8">
        <span className="text-bpf-secondary font-label tracking-widest uppercase font-bold text-sm">Join Our Mission</span>
        <h1 className="text-6xl md:text-7xl font-extrabold leading-[1.1] tracking-tighter text-bpf-on-surface font-headline">
          Weave Your <span className="italic text-bpf-primary">Story</span> with Ours
        </h1>
        <p className="text-xl text-bpf-on-surface-variant leading-relaxed max-w-xl font-body">
          Our community is a tapestry of individual actions, woven together to support youth empowerment and climate resilience. Every hand that joins us strengthens the pillars of our collective future.
        </p>
        <div className="flex gap-4">
          <button className="signature-gradient text-white px-10 py-5 rounded-full font-bold text-lg shadow-xl hover:scale-95 transition-transform font-label">
            Explore Pathways
          </button>
        </div>
      </div>
      <div className="relative">
        <div className="arch-mask aspect-[4/5] relative editorial-shadow">
          <img alt="Diverse community group collaborating" className="w-full h-full object-cover" src="/images/childrenposeforaphoto.jpeg"/>
        </div>
        <div className="absolute -bottom-8 -left-8 bg-bpf-secondary-container p-8 leaf-card-tr editorial-shadow max-w-[240px]">
          <p className="text-bpf-on-secondary-container font-bold text-lg leading-tight font-headline">1,200+ Active Contributors across 14 regions.</p>
        </div>
      </div>
    </section>
  );
}

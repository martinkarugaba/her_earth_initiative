export function VolunteerSection() {
  return (
    <section className="mt-20 lg:mt-40 bg-bpf-surface-container-low py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
        <div className="relative order-2 md:order-1">
          <div className="arch-mask aspect-[3/4] editorial-shadow bg-stone-200">
            <img alt="Mentor" className="w-full h-full object-cover" src="/images/womenintraining.jpeg"/>
          </div>
          <div className="absolute top-12 -right-12 bg-bpf-primary-fixed p-6 leaf-card-tl editorial-shadow w-48 text-center rotate-3">
            <span className="material-symbols-outlined text-4xl text-bpf-on-primary-fixed mb-2">volunteer_activism</span>
            <p className="font-bold text-bpf-on-primary-fixed font-headline">Mentorship matters.</p>
          </div>
        </div>
        <div className="space-y-8 order-1 md:order-2">
          <span className="text-bpf-primary font-label tracking-widest uppercase font-bold text-sm">Pathways 01</span>
          <h2 className="text-5xl font-extrabold tracking-tight text-bpf-on-surface font-headline">Volunteer Your <span className="italic text-bpf-primary">Time</span></h2>
          <p className="text-xl text-bpf-on-surface-variant leading-relaxed font-body">
            Engage in deep-impact mentorship and skills exchange. Your professional journey can be the blueprint for a young leader&apos;s success in Nairobi&apos;s tech hubs or rural innovation centers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-body">
            <div className="space-y-2">
              <h4 className="font-bold text-lg flex items-center gap-2 text-bpf-on-surface"><span className="material-symbols-outlined text-bpf-primary" style={{ fontVariationSettings: "'FILL' 1" }}>school</span> Mentorship</h4>
              <p className="text-bpf-on-surface-variant text-sm">Guided growth for emerging climate and social entrepreneurs.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-lg flex items-center gap-2 text-bpf-on-surface"><span className="material-symbols-outlined text-bpf-primary" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span> Skill-Based</h4>
              <p className="text-bpf-on-surface-variant text-sm">Pro-bono expertise in legal, design, or engineering for local projects.</p>
            </div>
          </div>
          <button className="border-2 border-bpf-primary text-bpf-primary px-8 py-4 rounded-full font-bold hover:bg-bpf-primary hover:text-white transition-all font-label">Sign Up to Mentor</button>
        </div>
      </div>
    </section>
  );
}

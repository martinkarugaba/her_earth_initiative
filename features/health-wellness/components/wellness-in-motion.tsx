export function WellnessInMotion() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-32 relative overflow-hidden no-line-section">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-bpf-primary/5 organic-blob -z-10 translate-x-1/4 -translate-y-1/4"></div>
      <div className="relative flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <div className="lg:w-5/12 z-20">
          <div className="inline-block mb-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-bpf-primary px-3 py-1 bg-bpf-primary/10 rounded-full">Community Workshops</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-headline font-extrabold mb-8 leading-[1.1] text-bpf-on-surface">Wellness in <br/><span className="italic text-bpf-primary">Motion</span></h2>
          <p className="text-lg text-bpf-on-surface-variant leading-relaxed mb-12 font-body">
            We believe health starts in the heart of the community. Our staggered workshop series brings together experts and neighbors to build resilient, healthy futures through active engagement.
          </p>
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-sm border border-bpf-primary/5 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="flex gap-6 items-start">
                <div className="w-16 h-16 shrink-0 organic-blob bg-bpf-primary-fixed flex items-center justify-center text-bpf-on-primary-fixed-variant">
                  <span className="material-symbols-outlined text-3xl">psychology</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-bpf-on-surface font-headline">Mental Health Circles</h4>
                  <p className="text-bpf-on-surface-variant text-sm leading-relaxed font-body">Safe spaces led by licensed counselors to discuss stress management and emotional resilience in a supportive group setting.</p>
                </div>
              </div>
            </div>
            <div className="bg-bpf-surface-container-low p-8 rounded-2xl shadow-sm border border-bpf-secondary/5 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 lg:ml-8">
              <div className="flex gap-6 items-start">
                <div className="w-16 h-16 shrink-0 organic-blob bg-bpf-secondary-fixed flex items-center justify-center text-bpf-on-secondary-fixed-variant">
                  <span className="material-symbols-outlined text-3xl">school</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-bpf-on-surface font-headline">School Awareness</h4>
                  <p className="text-bpf-on-surface-variant text-sm leading-relaxed font-body">Empowering youth with nutritional knowledge and physical health education directly where they learn and grow.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:w-7/12 relative">
          <div className="grid grid-cols-12 gap-4 items-end">
            <div className="col-span-8 relative group">
              <div className="absolute inset-0 bg-bpf-primary/20 organic-blob -z-10 scale-105 group-hover:scale-110 transition-transform duration-700"></div>
              <img alt="African community health gathering" className="arch-mask w-full aspect-[4/5] object-cover shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9lMpEqcqlcM7BIrbsQ2E7s2P0OkPQfGNJE7L-28G9T6kNKfEsyq_qFXEQWz6-vYnjN2K8BXMiwdebrU4dpCthC7qkLS-FE46fQ879SZphHqwCbrEQhwmsEosvqCgJzb4h9iAhvn0ln-206-eB0ShEngIH1rsGVAVRsObI7H0_ewzM6WLA8dOKvSfQ9xmiXQVpQYfct8JbRsuZNEHueTOJxSTeEWT78-B8Kx9cR3G_zdnIPzaVpShklOnv_E1fzL2TOCMCh0j2NAaf"/>
            </div>
            <div className="col-span-4 flex flex-col gap-4">
              <img alt="Children playing in community" className="leaf-shape w-full aspect-square object-cover shadow-lg hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZ0Z7xpE2Ya9MuQF5vkVJKTGZtc5g8SmA5neXTiGEggeT2Br0Zop7TJOG6E4ySUA8GUUdnAGL4v-NTstuMXcbsdGVXpkHR_ygZ6Idz1a5cvVomse4_Xwv_tsKcN_wUKwtWkrxKALevLvUyaFiO3RFnAKd7mqzQA5-tIRlg89Hx8lY2ANay8etZhrRA2vIFk3_lR1DMxP48qec6c5TE2VYpbUoETk5cBcWKYyDnBmoQYrCWRn8KEYwrFvFHcBngj5R9P506rDLSH_uF"/>
              <div className="signature-gradient p-6 leaf-shape-reverse shadow-xl flex flex-col items-center justify-center text-center text-white min-h-[160px] translate-x-[-20%]">
                <p className="text-5xl font-extrabold font-headline">24</p>
                <p className="text-[10px] font-bold uppercase tracking-widest mt-2 font-label">Workshops<br/>Monthly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AdvocateSection() {
  return (
    <section className="bg-bpf-surface-container-lowest py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
        <div className="order-2 md:order-1 flex gap-4">
          <div className="w-1/2 arch-mask aspect-[3/5] editorial-shadow bg-bpf-primary-container/20">
            <img alt="Activists" className="w-full h-full object-cover" src="/images/women-farming.jpeg"/>
          </div>
          <div className="w-1/2 flex flex-col gap-4 mt-20">
            <div className="h-48 rounded-full bg-bpf-primary-fixed/20 editorial-shadow"></div>
            <div className="arch-mask aspect-square editorial-shadow bg-bpf-secondary-container/20">
              <img alt="Group talking" className="w-full h-full object-cover" src="/images/womeninsidetraining.jpeg"/>
            </div>
          </div>
        </div>
        <div className="space-y-8 order-1 md:order-2">
          <span className="text-bpf-tertiary font-label tracking-widest uppercase font-bold text-sm">Pathways 03</span>
          <h2 className="text-5xl font-extrabold tracking-tight text-bpf-on-surface font-headline">Advocate for <span className="italic text-bpf-tertiary">Change</span></h2>
          <p className="text-xl text-bpf-on-surface-variant leading-relaxed font-body">
            Use your voice to catalyze movement. We provide the tools for digital campaigning and policy awareness, turning individual influence into collective action for climate justice.
          </p>
          <div className="bg-white p-8 leaf-card-tl editorial-shadow space-y-4 text-bpf-on-surface font-body">
            <div className="flex items-center gap-4 border-b border-bpf-surface-container pb-4">
              <span className="material-symbols-outlined text-bpf-tertiary">campaign</span>
              <span className="font-bold">Digital Toolkits</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-bpf-tertiary">policy</span>
              <span className="font-bold">Policy Briefs</span>
            </div>
          </div>
          <button className="signature-gradient text-white px-10 py-5 rounded-full font-bold shadow-xl hover:scale-95 transition-transform font-label">Get the Toolkit</button>
        </div>
      </div>
    </section>
  );
}

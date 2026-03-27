export function PartnerSection() {
  return (
    <section className="bg-bpf-surface-container py-32">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-24 items-center">
        <div className="space-y-8">
          <span className="text-bpf-secondary font-label tracking-widest uppercase font-bold text-sm">Pathways 02</span>
          <h2 className="text-5xl font-extrabold tracking-tight text-bpf-on-surface font-headline">Become a <span className="italic text-bpf-secondary">Partner</span></h2>
          <p className="text-xl text-bpf-on-surface-variant leading-relaxed font-body">
            We seek strategic alignments with organizations that believe in systemic change. Together, we can co-create CSR programs that offer more than just funding—they offer a future.
          </p>
          <ul className="space-y-4 font-body">
            <li className="flex items-start gap-4">
              <div className="mt-1 w-6 h-6 rounded-full bg-bpf-secondary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xs text-bpf-on-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>handshake</span>
              </div>
              <div>
                <span className="font-bold block text-bpf-on-surface">CSR Alignments</span>
                <span className="text-bpf-on-surface-variant text-sm">Integrate your brand&apos;s purpose with on-the-ground impact.</span>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="mt-1 w-6 h-6 rounded-full bg-bpf-secondary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xs text-bpf-on-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>hub</span>
              </div>
              <div>
                <span className="font-bold block text-bpf-on-surface">Shared Impact</span>
                <span className="text-bpf-on-surface-variant text-sm">Transparent reporting on how collective resources build resilience.</span>
              </div>
            </li>
          </ul>
        </div>
        <div className="relative">
          <div className="arch-mask-bottom aspect-square editorial-shadow bg-stone-300">
            <img alt="Partners" className="w-full h-full object-cover" src="/images/childrenreceiveshoolmaterials.jpeg"/>
          </div>
          <div className="absolute -bottom-10 -left-10 bg-white p-12 leaf-card-br editorial-shadow">
            <p className="text-4xl font-extrabold italic text-bpf-secondary font-headline">Visionary.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

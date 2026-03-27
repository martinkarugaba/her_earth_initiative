export function CoreCommitmentSection() {
  return (
    <section className="py-32 max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
      <div className="order-2 md:order-1 relative">
        <div className="grid grid-cols-2 gap-4">
          <div className="arch-mask aspect-square editorial-shadow">
            <img alt="Planting sapling" className="w-full h-full object-cover" src="/images/womeninfloricultew.jpeg"/>
          </div>
          <div className="rounded-full aspect-square bg-bpf-primary-fixed/30 flex items-center justify-center p-8 text-center rotate-6">
            <p className="text-bpf-primary font-bold italic text-xl font-headline">Integrity in every action.</p>
          </div>
          <div className="leaf-card-tl bg-bpf-secondary-fixed/30 p-12 flex flex-col justify-end">
            <p className="text-bpf-secondary font-bold text-2xl font-headline">Empathy</p>
          </div>
          <div className="arch-mask aspect-square editorial-shadow">
            <img alt="Colleagues" className="w-full h-full object-cover" src="/images/womenatpigsty.jpeg"/>
          </div>
        </div>
      </div>
      <div className="order-1 md:order-2 space-y-10">
        <h2 className="text-5xl font-extrabold tracking-tight text-bpf-on-surface font-headline">Our Core <span className="italic text-bpf-primary">Commitment</span></h2>
        <div className="space-y-6 font-body">
          <div className="group">
            <h4 className="text-xl font-bold text-bpf-on-surface flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-bpf-primary"></span> Compassion &amp; Empowerment
            </h4>
            <p className="text-bpf-on-surface-variant mt-2 pl-5">Rooting every project in the dignity and potential of the individuals we serve.</p>
          </div>
          <div className="group">
            <h4 className="text-xl font-bold text-bpf-on-surface flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-bpf-secondary"></span> Integrity &amp; Collaboration
            </h4>
            <p className="text-bpf-on-surface-variant mt-2 pl-5">Building trust through radical transparency and the power of collective wisdom.</p>
          </div>
          <div className="group">
            <h4 className="text-xl font-bold text-bpf-on-surface flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-bpf-tertiary"></span> Radical Inclusivity
            </h4>
            <p className="text-bpf-on-surface-variant mt-2 pl-5">Ensuring every voice has a seat at the table and every story is heard.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

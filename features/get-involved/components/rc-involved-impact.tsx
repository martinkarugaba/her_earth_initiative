export function RcInvolvedImpact() {
  return (
    <section className="py-24 bg-bpf-surface-container-low px-8 md:px-16" id="impact">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-12 bg-bpf-surface-container-lowest rounded-xl flex flex-col items-center text-center">
            <div className="text-6xl font-headline font-black text-bpf-secondary mb-2">70%</div>
            <div className="text-bpf-on-surface-variant font-medium">Girls & Young Women Reach</div>
          </div>
          <div className="p-12 bg-bpf-primary-container text-bpf-on-primary-container rounded-xl flex flex-col items-center text-center">
            <div className="text-6xl font-headline font-black text-bpf-primary-fixed mb-2">500+</div>
            <div className="text-bpf-primary-fixed-dim font-medium">Seedlings Distributed</div>
          </div>
          <div className="p-12 bg-bpf-surface-container-highest rounded-xl flex flex-col items-center text-center">
            <div className="text-6xl font-headline font-black text-bpf-tertiary-container mb-2">550+</div>
            <div className="text-bpf-on-surface-variant font-medium">Impact Leaders Trained</div>
          </div>
        </div>
      </div>
    </section>
  );
}

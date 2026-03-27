export function HealthStats() {
  return (
    <section className="px-8 lg:px-24 py-20 bg-bpf-surface no-line-section">
      <div className="max-w-7xl mx-auto border-y border-bpf-surface-container-highest py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-bpf-primary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
            <div className="text-5xl font-extrabold text-bpf-on-surface mb-2 font-headline">12k+</div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-bpf-on-surface-variant font-label">Lives Touched Daily</p>
          </div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-bpf-primary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
            <div className="text-5xl font-extrabold text-bpf-on-surface mb-2 font-headline">450+</div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-bpf-on-surface-variant font-label">Local Health Agents</p>
          </div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-bpf-primary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
            <div className="text-5xl font-extrabold text-bpf-on-surface mb-2 font-headline">85%</div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-bpf-on-surface-variant font-label">Access Rate Increase</p>
          </div>
        </div>
      </div>
    </section>
  );
}

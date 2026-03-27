export function DonateSidebar() {
  return (
    <section className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 max-w-[1536px] mx-auto">
      <div className="mb-14 md:mb-20">
        <h2 className="text-4xl md:text-5xl font-black text-bpf-primary tracking-tight mb-6">
          Direct Ground Impact
        </h2>
        <div className="h-1.5 w-28 bg-bpf-secondary rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        <article className="bg-bpf-surface-container p-8 sm:p-10 rounded-3xl">
          <div className="w-16 h-16 bg-bpf-secondary-container rounded-full flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-bpf-on-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
              eco
            </span>
          </div>
          <h3 className="text-4xl font-black text-bpf-primary mb-3">$25</h3>
          <p className="text-lg font-bold text-bpf-on-surface mb-2">10 Seedlings</p>
          <p className="text-bpf-on-surface-variant">
            Provides climate-resilient indigenous tree seedlings for community woodlots.
          </p>
        </article>

        <article className="bg-bpf-surface-container-highest p-8 sm:p-10 rounded-3xl md:translate-y-10">
          <div className="w-16 h-16 bg-bpf-primary-container rounded-full flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
              school
            </span>
          </div>
          <h3 className="text-4xl font-black text-bpf-primary mb-3">$100</h3>
          <p className="text-lg font-bold text-bpf-on-surface mb-2">Women&apos;s Training</p>
          <p className="text-bpf-on-surface-variant">
            Funds a full day of agroforestry training for 5 women leaders in Western Uganda.
          </p>
        </article>

        <article className="bg-bpf-surface-container p-8 sm:p-10 rounded-3xl">
          <div className="w-16 h-16 bg-bpf-tertiary-container rounded-full flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
              water_drop
            </span>
          </div>
          <h3 className="text-4xl font-black text-bpf-primary mb-3">$500</h3>
          <p className="text-lg font-bold text-bpf-on-surface mb-2">Water Security</p>
          <p className="text-bpf-on-surface-variant">
            Installation of localized rainwater harvesting for a new forest nursery site.
          </p>
        </article>
      </div>
    </section>
  );
}

import Image from "next/image";

export function RegionalPillars() {
  return (
    <section className="py-24 md:py-32 bg-bpf-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-14 md:mb-20">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-bpf-secondary mb-4">
            Geographic Footprint
          </p>
          <h2 className="text-[clamp(2.2rem,6vw,4.2rem)] font-extrabold text-bpf-primary leading-[1.03] tracking-tight max-w-2xl">
            Regional Resilience Hubs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[240px] sm:auto-rows-[280px] md:auto-rows-[350px]">
          <article className="md:col-span-8 md:row-span-2 group relative overflow-hidden rounded-[2rem] bg-bpf-surface-container-low border border-bpf-surface-container p-6 sm:p-8 lg:p-10 flex flex-col justify-end transition-all hover:shadow-2xl">
            <div className="absolute inset-0 z-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAy5kgiLbHQRlVoS0AMdPOPVUUBnUm-ClVgf0T6H1ZgNAHrN4sZo1rXLrTQF__1-DcMG_HQjVjiEdQSAaKH2TaQ6ErSV7JYfZqh4dz9qBbdEcuMwLCJ4hFx60idDNWSl0cqKevuOfiNgLbVHlCA7X6uFLyouNCeG9XMzJgYQdnSOPBYpIMC6ws1SBwRZIZHR44pepPQwB4AjxukYHc1hz190pjEEL0a77MGYUBMAvK8IEkS5G1W5qm59uIeNoQNPSXuXwT1xfSqU6Md"
                alt="Misty mountain landscape of Kabarole district"
                className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bpf-surface via-bpf-surface/60 to-transparent" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-12 items-end">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-bpf-secondary text-bpf-on-secondary text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                    Kabarole
                  </span>
                  <span className="text-bpf-secondary font-bold text-[10px] uppercase tracking-[0.14em]">
                    Ruteete, Busoro & Kasenda
                  </span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-bpf-primary mb-4">
                  Wetland Restoration
                </h3>
                <p className="text-bpf-on-surface-variant max-w-md">
                  Mobilizing women to reduce wetland encroachment and protect water catchment areas through climate-smart farming.
                </p>
              </div>

              <div className="w-full md:w-auto grid grid-cols-2 gap-4">
                <div className="bg-white/80 backdrop-blur p-4 sm:p-6 rounded-2xl border border-bpf-secondary/10">
                  <div className="text-2xl sm:text-3xl font-bold text-bpf-primary">450</div>
                  <p className="text-[10px] uppercase font-bold text-bpf-secondary">Women Trained</p>
                </div>
                <div className="bg-white/80 backdrop-blur p-4 sm:p-6 rounded-2xl border border-bpf-secondary/10">
                  <div className="text-2xl sm:text-3xl font-bold text-bpf-primary">500</div>
                  <p className="text-[10px] uppercase font-bold text-bpf-secondary">Seedlings</p>
                </div>
              </div>
            </div>
          </article>

          <article className="md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-[2rem] bg-bpf-secondary p-6 sm:p-8 flex flex-col justify-between transition-all hover:shadow-2xl">
            <div className="relative z-10">
              <h4 className="text-bpf-secondary-fixed font-bold text-xs uppercase tracking-[0.2em] mb-2">
                Ntoroko
              </h4>
              <h3 className="text-2xl font-bold text-white mb-4">Flood Mitigation</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Protecting river banks in Kanara and Rwebisengo from Semliki river floods.
              </p>
            </div>
          </article>

          <article className="md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-[2rem] bg-bpf-primary p-6 sm:p-8 flex flex-col justify-between transition-all hover:shadow-2xl">
            <div className="relative z-10">
              <h4 className="text-bpf-secondary-fixed font-bold text-xs uppercase tracking-[0.2em] mb-2">
                Kyenjojo
              </h4>
              <h3 className="text-2xl font-bold text-white mb-4">Tree Nursery Focus</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Establishing nurseries in Bugaaki and Kyarusozi for environmental conservation and income.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

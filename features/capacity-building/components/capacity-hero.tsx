import Image from "next/image";

export function CapacityHero() {
  return (
    <section className="relative px-8 py-20 lg:py-32 max-w-7xl mx-auto">
      {/* Background Decorative Blob — subtle, matching reference */}
      <div className="absolute -top-20 -right-20 w-96 h-96 organic-blob bg-bpf-primary-fixed/10 -z-10 blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="relative z-10">
          <p className="font-label text-[11px] font-bold uppercase tracking-[0.4em] text-bpf-secondary mb-6">
            Capacity Building
          </p>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tighter leading-[1.1] mb-8 font-headline">
            Planting the <br />
            <span className="text-bpf-primary italic">Seeds of Change</span>
          </h1>
          <p className="text-lg text-bpf-on-surface-variant max-w-xl leading-relaxed mb-10">
            Our Capacity Building program is more than training—it&apos;s an
            ecosystem of empowerment. We weave traditional wisdom with modern
            technical skills to foster resilient communities that grow from
            within.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="signature-gradient text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 active:scale-95 transition-transform">
              View Curriculum
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <button className="bg-bpf-surface-container-high px-8 py-4 rounded-full font-bold hover:bg-bpf-surface-variant transition-colors active:scale-95">
              Our Impact Report
            </button>
          </div>
        </div>

        {/* Right Image Container */}
        <div className="relative">
          <div className="leaf-shape w-full aspect-[4/5] bg-bpf-surface-container overflow-hidden shadow-2xl relative">
            <img
              alt="Young woman in Uganda practicing sustainable agriculture"
              className="w-full h-full object-cover"
              src="/images/womeninsidetraining.jpeg"
            />
            <div className="absolute inset-0 bg-bpf-primary/10 mix-blend-multiply" />
          </div>

          {/* Overlapping organic card */}
          <div className="absolute -bottom-10 -left-10 md:-left-20 bg-white p-8 rounded-xl shadow-[0_20px_40px_rgba(27,28,25,0.06)] max-w-xs border-l-4 border-bpf-secondary z-10">
            <p className="italic text-bpf-on-surface font-medium leading-relaxed">
              &quot;The arbor didn&apos;t just give us shade; it gave us the
              knowledge to plant our own forests.&quot;
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-bpf-tertiary-fixed overflow-hidden">
                <img
                  alt="Elena Vance"
                  className="w-full h-full object-cover"
                  src="/images/womeninsidetraining.jpeg"
                />
              </div>
              <div>
                <p className="text-sm font-bold">Elena Vance</p>
                <p className="text-[10px] uppercase tracking-widest text-bpf-outline">
                  2023 Graduate
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

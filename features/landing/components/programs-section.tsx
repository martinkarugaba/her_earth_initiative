export function ProgramsSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-32" id="programs">
      {/* Section Header */}
      <div className="mb-20 text-center">
        <span className="text-bpf-primary font-bold tracking-widest uppercase text-xs">
          OUR INITIATIVES
        </span>
        <h2 className="text-5xl md:text-6xl font-extrabold font-headline mt-4">
          <span className="italic">Programs</span>
        </h2>
      </div>

      <div className="relative flex flex-col gap-12 lg:gap-16">
        {/* Row 1: Capacity Building & Empowerment */}
        <div className="flex flex-col lg:flex-row gap-8 lg:items-center">
          {/* Capacity Building (Prominent) */}
          <div className="lg:w-3/5 group relative overflow-hidden leaf-card editorial-shadow min-h-[500px] flex items-end">
            <img
              alt="Empowered woman professional"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBNgjdoOBkCurUrEu8BZZF9sF6_9yteNFvDmnx15tXOBbmoDMv9IPLkzr8UXH7S2N1mmoHERkd85-S9xkMMMX0ZRU2GiKlZrAsxXUyh7jy2uQPtUO9R2VmCXqeBxP-qfk33jW5-8KXtxgJltnoP6xegaFxT2yc6j4hOOcbud74tPS2hUMWjcG0PstvaSLCko_yhv_UvjjL4iBrYFS5OBdx9hZtLJ4O3WdGU6OtrfdOJujCNAkglcvJSR_0iyPt1i2Jw4uJZ1c0UScF"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bpf-primary)]/95 via-[var(--bpf-primary)]/40 to-transparent" />
            <div className="relative z-10 p-12 text-bpf-on-primary">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-4xl">
                  trending_up
                </span>
              </div>
              <h3 className="text-4xl font-extrabold font-headline mb-4">
                Capacity Building
              </h3>
              <p className="max-w-xl text-lg opacity-90 leading-relaxed">
                Comprehensive workshops for self-organization, leadership
                development, and essential life skills designed to spark
                generational community growth.
              </p>
            </div>
          </div>

          {/* Empowerment */}
          <div className="lg:w-2/5 flex flex-col gap-8">
            <div className="bg-bpf-secondary-fixed p-10 leaf-card-reverse editorial-shadow hover:-translate-y-2 transition-transform duration-500 h-full group">
              <div className="w-14 h-14 bg-bpf-secondary rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-white">
                  diversity_1
                </span>
              </div>
              <h3 className="text-2xl font-bold font-headline text-bpf-on-secondary-fixed mb-4">
                Empowerment
              </h3>
              <p className="text-bpf-on-secondary-fixed-variant leading-relaxed">
                Providing scholarships and mentorship for youth and women to
                ensure long-term independence and creative freedom.
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: Development, Health, Relief */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Development */}
          <div className="bg-bpf-surface-container-high p-10 rounded-3xl editorial-shadow hover:bg-bpf-tertiary-fixed transition-colors duration-500 group">
            <div className="w-14 h-14 bg-bpf-tertiary-container rounded-full flex items-center justify-center mb-6 group-hover:bg-bpf-tertiary transition-colors">
              <span className="material-symbols-outlined text-white">
                foundation
              </span>
            </div>
            <h3 className="text-2xl font-bold font-headline mb-4">
              Development
            </h3>
            <p className="text-bpf-on-surface-variant leading-relaxed">
              Infrastructure and clean water programs designed to enhance
              resilience in rural landscapes and agricultural hubs.
            </p>
          </div>

          {/* Health */}
          <div className="bg-bpf-surface-container-high p-10 rounded-3xl editorial-shadow hover:bg-bpf-primary-fixed transition-colors duration-500 group">
            <div className="w-14 h-14 bg-bpf-primary-container rounded-full flex items-center justify-center mb-6 group-hover:bg-bpf-primary transition-colors">
              <span className="material-symbols-outlined text-white">
                health_and_safety
              </span>
            </div>
            <h3 className="text-2xl font-bold font-headline mb-4">
              Health & Wellness
            </h3>
            <p className="text-bpf-on-surface-variant leading-relaxed">
              Healthcare services and wellness programs driving community
              wellbeing at every stage of life.
            </p>
          </div>

          {/* Relief */}
          <div className="bg-bpf-inverse-surface p-10 rounded-3xl editorial-shadow hover:bg-bpf-error transition-colors duration-500 group text-white">
            <div className="w-14 h-14 bg-bpf-error rounded-full flex items-center justify-center mb-6 group-hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-white group-hover:text-bpf-error">
                emergency
              </span>
            </div>
            <h3 className="text-2xl font-bold font-headline mb-4">
              Emergency Relief
            </h3>
            <p className="text-white/70 leading-relaxed group-hover:text-white">
              Immediate aid and long-term recovery strategies during
              environmental or social crises.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

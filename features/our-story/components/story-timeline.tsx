export function StoryTimeline() {
  return (
    <section className="py-32 max-w-5xl mx-auto px-6">
      <h2 className="font-headline text-4xl font-bold mb-16 text-center italic text-bpf-on-surface">
        Our Archival Timeline
      </h2>

      <div className="relative">
        {/* Center Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-bpf-outline-variant" />

        {/* 2020 */}
        <div className="relative mb-24">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 md:text-right">
              <h3 className="font-headline font-black text-4xl text-bpf-primary">
                2020
              </h3>
              <p className="font-bold text-bpf-on-surface">The Foundation Year</p>
              <p className="text-sm text-bpf-on-surface-variant mt-2 max-w-xs ml-auto">
                Established with a commitment to spreading hope and kindness 
                following the challenges of the COVID-19 pandemic.
              </p>
            </div>
            <div className="z-10 w-4 h-4 rounded-full bg-bpf-primary border-4 border-bpf-surface shadow-sm shrink-0" />
            <div className="md:w-1/2" />
          </div>
        </div>

        {/* 2021 */}
        <div className="relative mb-24">
          <div className="flex flex-col md:flex-row-reverse items-center gap-8">
            <div className="md:w-1/2 md:text-left">
              <h3 className="font-headline font-black text-4xl text-bpf-secondary">
                2021
              </h3>
              <p className="font-bold text-bpf-on-surface">Official Registration</p>
              <p className="text-sm text-bpf-on-surface-variant mt-2 max-w-xs">
                Officially registered as a nonprofit organization dedicated to 
                uplifting marginalized youth, women, and children.
              </p>
            </div>
            <div className="z-10 w-4 h-4 rounded-full bg-bpf-secondary border-4 border-bpf-surface shadow-sm shrink-0" />
            <div className="md:w-1/2" />
          </div>
        </div>

        {/* Present */}
        <div className="relative">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 md:text-right">
              <h3 className="font-headline font-black text-4xl text-bpf-primary">
                Today
              </h3>
              <p className="font-bold text-bpf-on-surface">Regional Impact</p>
              <p className="text-sm text-bpf-on-surface-variant mt-2 max-w-xs ml-auto">
                Delivering capacity building, health initiatives, and climate 
                resilience programs across multiple districts in Uganda.
              </p>
            </div>
            <div className="z-10 w-4 h-4 rounded-full bg-bpf-primary border-4 border-bpf-surface shadow-sm shrink-0" />
            <div className="md:w-1/2" />
          </div>
        </div>
      </div>
    </section>
  );
}

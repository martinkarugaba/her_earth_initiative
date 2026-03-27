import Image from "next/image";

export function RcInvolvedCorporate() {
  return (
    <section className="py-32 px-8 md:px-16 bg-bpf-primary-container rounded-60 mx-4 md:mx-8" id="corporate">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-bpf-on-primary-fixed mb-6 tracking-tight">
            Strategic Co-Funding
          </h2>
          <p className="text-bpf-primary-fixed-dim text-lg max-w-2xl mx-auto">
            Partner with Blessed Pillars to drive data-driven climate adaptation through scalable impact investments.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 bg-bpf-surface-container-low/10 rounded-3xl p-10 backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-4">Seedling Distribution Programs</h3>
            <p className="text-bpf-primary-fixed-dim mb-8">Directly fund the planting of indigenous species across the Rwenzori foothills.</p>
            <div className="h-64 rounded-2xl overflow-hidden relative">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVYsLLB6yMe6XlfDOkYRjhMO7f4pfJn5AKIIhHHJZS3CNNgdmZ33YtY48fFuXSjPY1jaWi4_Egq5FFzfaX03U9GNFE7uxYIijwO5u72Q2AO-CIZVR5rT3el015sFTfkiartPpa5OwcXKLLOZpI8Lgz4eDjA3eHa5tK2SqbLpeE1rzts4EOetndDiqzEAUE-SDlWaqpwMdeinLslg2tenUjU_gNW6ziGsMaK15Kani-4NztiTS_1yrfpUdg7-IJbrT6kQ68z2XsoT0L"
                alt="Tree nursery with saplings"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </div>
          </div>
          <div className="md:col-span-4 bg-bpf-secondary text-bpf-on-secondary rounded-3xl p-10 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-5xl mb-6 block">
                insights
              </span>
              <h3 className="text-2xl font-bold mb-4">Data-Driven Adaptation</h3>
              <p className="opacity-90">Access transparent impact reporting and environmental data for your ESG requirements.</p>
            </div>
            <button type="button" className="mt-8 bg-bpf-on-secondary text-bpf-secondary w-full py-3 rounded-full font-bold hover:scale-95 transition-transform">
              Inquire Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

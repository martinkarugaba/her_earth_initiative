export function ProgramsCta() {
  return (
    <section className="max-w-7xl mx-auto px-8 mt-32">
      <div className="bg-bpf-surface-container-highest leaf-shape-1 p-12 md:p-24 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
        {/* Decorative blur */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-bpf-primary-fixed/20 rounded-full blur-3xl" />

        {/* Text Column */}
        <div className="flex-1 z-10">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6 text-bpf-on-surface leading-tight">
            Ready to plant the seeds of{" "}
            <span className="text-bpf-secondary italic">change?</span>
          </h2>
          <p className="text-bpf-on-surface-variant text-lg mb-8">
            Your support directly funds these programs. Whether through time,
            talent, or treasure, you are a pillar of our foundation.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="signature-gradient text-bpf-on-primary px-8 py-4 rounded-full font-bold editorial-shadow transition-transform hover:scale-105">
              Become a Partner
            </button>
            <button className="bg-bpf-surface-container-lowest text-bpf-primary px-8 py-4 rounded-full font-bold hover:bg-bpf-primary-fixed/10 transition-colors">
              Volunteering
            </button>
          </div>
        </div>

        {/* Impact Progress Card */}
        <div className="flex-1 z-10 w-full">
          <div className="bg-bpf-surface-container-lowest p-8 leaf-shape-2 editorial-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-bpf-primary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-bpf-on-primary-fixed">
                  volunteer_activism
                </span>
              </div>
              <div>
                <h4 className="font-bold text-bpf-on-surface">
                  Join The Movement
                </h4>
                <p className="text-sm text-bpf-on-surface-variant">
                  Impacting Communities Today
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center bg-bpf-surface-container-low p-4 rounded-xl">
                <span className="font-bold text-bpf-on-surface text-sm">Target Demographic</span>
                <span className="font-black text-bpf-primary">60% Women & Girls</span>
              </div>
              <div className="flex justify-between items-center bg-bpf-surface-container-low p-4 rounded-xl">
                <span className="font-bold text-bpf-on-surface text-sm">Operating Regions</span>
                <span className="font-black text-bpf-secondary">4 Districts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

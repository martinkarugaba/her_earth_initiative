import Image from "next/image";

const trackingPoints = [
  "GPS Tagged Growth Tracking",
  "Quarterly Soil Health Assessments",
  "Local Steward Verification",
];

export function RcCommunityMonitoring() {
  return (
    <section
      id="projects"
      className="mt-24 md:mt-40 bg-bpf-surface-container-low py-20 md:py-32 rounded-t-[3.8rem] md:rounded-t-[6.25rem]"
    >
      <div className="max-w-[1536px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        <div className="relative">
          <div
            className="w-full aspect-square overflow-hidden editorial-shadow"
            style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5eOReouJIr_zhPc7ZkW91yMV3l_Rlkyd-MWNtWXydGdNcqdTqYP1ZkFNUzlQcgku0IhzP59lh4JbUCQaABn6_bTDF4Bwa_Fev5v8UsmTDVSAE8oh4Fy44NuIrQslOYn-eYNM3mDrkwlBi-gCPEM0pjwOiZdFm2k5jRyqzri0T-6NNLd5tN6sXGP-sWbKUjCZ7V6jOn-OpV0PIrwcEBTqfpHhMMIspDzYfnBYk44JEOEOEdDDA54_1MCnyfqUgkGjXnK5LVNOXVKcG"
              alt="A young Ugandan woman in the field using a smartphone app to log sapling data"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute top-10 right-0 bg-bpf-surface-container-lowest p-5 sm:p-6 rounded-2xl editorial-shadow flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-bpf-secondary-container text-bpf-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined">satellite_alt</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-bpf-on-surface-variant">
                Real-time Data
              </p>
              <p className="text-bpf-primary font-bold">98% Survival Rate</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase font-bold text-bpf-secondary mb-6">
            Transparent Impact
          </p>
          <h2 className="text-[clamp(2.1rem,5vw,3.25rem)] font-black text-bpf-primary-container leading-tight mb-8">
            Community-Based
            <br />
            Monitoring (CBM)
          </h2>
          <p className="text-lg text-bpf-on-surface-variant leading-relaxed mb-10 max-w-xl">
            We don&apos;t just plant trees; we track their life cycle. Using mobile-first
            CBM tools, our local matriarchs log every sapling&apos;s growth, ensuring
            accountability and measurable carbon sequestration for every donor.
          </p>

          <ul className="space-y-6">
            {trackingPoints.map((point) => (
              <li key={point} className="flex items-center gap-4 text-bpf-primary font-semibold">
                <span className="w-6 h-6 rounded-full bg-bpf-secondary text-white text-[10px] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xs">check</span>
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

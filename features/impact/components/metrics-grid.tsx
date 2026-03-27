const metrics = [
  {
    icon: "verified_user",
    value: "92%",
    label: "Efficiency Rate",
    description:
      "Every donation is optimized to ensure maximum direct impact on local community initiatives.",
    bgColor: "bg-bpf-surface-container-lowest",
    iconBg: "bg-bpf-primary",
    iconText: "text-bpf-on-primary",
    valueColor: "text-bpf-primary",
  },
  {
    icon: "diversity_3",
    value: "48",
    label: "Active Programs",
    description:
      "From urban reforestation to educational grants, our diverse programs cater to unique regional needs.",
    bgColor: "bg-bpf-surface-container-highest",
    iconBg: "bg-bpf-secondary",
    iconText: "text-bpf-on-secondary",
    valueColor: "text-bpf-secondary",
  },
  {
    icon: "public",
    value: "12",
    label: "Regions Reached",
    description:
      "Expanding our footprint across borders, fostering a global network of sustainable growth.",
    bgColor: "bg-bpf-surface-container-lowest",
    iconBg: "bg-bpf-primary-container",
    iconText: "text-bpf-on-primary-container",
    valueColor: "text-bpf-primary-container",
  },
];

export function MetricsGrid() {
  return (
    <section className="bg-bpf-surface-container-low py-24 mb-24">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-bpf-on-surface mb-4">
            Integrity in <span className="italic">Action</span>
          </h2>
          <p className="text-bpf-on-surface-variant max-w-xl mx-auto">
            Measuring what matters through a lens of radical transparency and
            operational excellence.
          </p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {metrics.map((metric, i) => (
            <div key={metric.label} className={`relative group ${i > 0 ? "mt-8 md:mt-0" : ""}`}>
              <div
                className={`${metric.bgColor} rounded-[1.5rem] p-8 pt-16 h-full transition-transform hover:translate-y-[-8px]`}
              >
                {/* Floating icon */}
                <div
                  className={`absolute -top-6 left-8 w-16 h-16 ${metric.iconBg} rounded-full flex items-center justify-center ${metric.iconText} editorial-shadow`}
                >
                  <span className="material-symbols-outlined text-3xl">
                    {metric.icon}
                  </span>
                </div>
                <h3
                  className={`text-5xl font-extrabold ${metric.valueColor} mb-2`}
                >
                  {metric.value}
                </h3>
                <div className="font-bold text-bpf-on-surface mb-4 uppercase tracking-wider text-sm">
                  {metric.label}
                </div>
                <p className="text-bpf-on-surface-variant leading-relaxed">
                  {metric.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

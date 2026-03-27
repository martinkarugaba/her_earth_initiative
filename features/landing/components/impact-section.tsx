const impactItems = [
  {
    icon: "school",
    title: "Educational Support",
    description:
      "Enabling youths and children to access education and break the cycle of poverty.",
    chipBg: "bg-bpf-primary-fixed",
    chipText: "text-bpf-on-primary-fixed",
  },
  {
    icon: "health_and_safety",
    title: "Healthcare Delivery",
    description:
      "Delivering essential, preventive health services to improve outcomes in underserved areas.",
    chipBg: "bg-bpf-secondary-fixed",
    chipText: "text-bpf-on-secondary-fixed",
  },
  {
    icon: "foundation",
    title: "Community Development",
    description:
      "Enhancing infrastructure, sanitation, and economic opportunities for marginalized populations.",
    chipBg: "bg-bpf-tertiary-fixed",
    chipText: "text-bpf-on-tertiary-fixed",
  },
  {
    icon: "trending_up",
    title: "Skills Empowerment",
    description:
      "Equipping individuals with knowledge and opportunities to build brighter futures.",
    chipBg: "bg-bpf-primary-container",
    chipText: "text-bpf-on-primary-container",
  },
  {
    icon: "emergency",
    title: "Emergency Response",
    description:
      "Responding swiftly to provide critical aid and support during times of greatest need.",
    chipBg: "bg-bpf-error-container",
    chipText: "text-bpf-on-error-container",
  },
  {
    icon: "eco",
    title: "Climate Awareness",
    description:
      "Building capacity on environmental issues to foster long-term resilience and sustainability.",
    chipBg: "bg-bpf-surface-variant",
    chipText: "text-bpf-on-surface-variant",
  },
];

export function ImpactSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left: Circular Progress Visual */}
        <div className="relative">
          <div className="w-full aspect-square bg-bpf-surface-container rounded-full relative overflow-hidden flex items-center justify-center">
            {/* Animated ring */}
            <div className="w-[85%] h-[85%] border-8 border-bpf-primary-fixed rounded-full border-t-bpf-primary animate-pulse" />
            {/* Center stat */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <span className="material-symbols-outlined text-6xl text-bpf-primary mb-2">
                groups
              </span>
              <span className="text-lg font-bold text-bpf-on-surface uppercase tracking-widest mt-2">
                Vulnerable Households
              </span>
              <p className="text-sm text-bpf-on-surface-variant mt-4 max-w-xs">
                Consistent outreach connecting marginalized families with necessary resources.
              </p>
            </div>
          </div>

          {/* Villages chip */}
          <div className="absolute -top-4 -right-4 bg-bpf-secondary-fixed p-6 rounded-[1.5rem] editorial-shadow max-w-[200px] leaf-shape-tr-bl">
            <span className="text-3xl font-bold text-bpf-on-secondary-fixed font-headline">
              4+
            </span>
            <p className="text-xs font-bold text-bpf-on-secondary-fixed-variant uppercase mt-1">
              Districts Served
            </p>
          </div>

          {/* Testimonial chip */}
          <div className="absolute -bottom-8 -left-8 bg-bpf-surface-container-highest p-6 rounded-[1.5rem] editorial-shadow max-w-[220px]">
            <div className="flex -space-x-3 mb-3">
              <img
                alt="Profile photo"
                className="w-10 h-10 rounded-full ring-2 ring-white object-cover"
                src="/images/womenatpigsty.jpeg"
              />
              <img
                alt="Profile photo"
                className="w-10 h-10 rounded-full ring-2 ring-white object-cover"
                src="/images/womeninfloricultew.jpeg"
              />
              <img
                alt="Profile photo"
                className="w-10 h-10 rounded-full ring-2 ring-white object-cover"
                src="/images/womeninsidetraining.jpeg"
              />
            </div>
            <p className="text-sm font-medium italic">
              &ldquo;Blessed Pillars didn&apos;t just give us resources, they
              gave us a voice.&rdquo;
            </p>
          </div>
        </div>

        {/* Right: Impact Details */}
        <div>
          <span className="text-bpf-secondary font-bold tracking-widest uppercase text-xs">
            REAL WORLD CHANGE
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold font-headline mt-4 mb-8">
            Measurable <span className="italic">growth</span>, rooted in empathy.
          </h2>
          <div className="space-y-8">
            {impactItems.map((item) => (
              <div key={item.title} className="flex gap-6 items-start">
                <div
                  className={`mt-1 w-12 h-12 ${item.chipBg} rounded-full shrink-0 flex items-center justify-center`}
                >
                  <span
                    className={`material-symbols-outlined ${item.chipText}`}
                  >
                    {item.icon}
                  </span>
                </div>
                <div>
                  <h4 className="text-xl font-bold font-headline mb-2">
                    {item.title}
                  </h4>
                  <p className="text-bpf-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

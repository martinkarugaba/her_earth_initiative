const impactItems = [
  {
    icon: "water_drop",
    title: "Resource Equity",
    description:
      "Redistributing water and energy solutions to marginalized agricultural clusters.",
    chipBg: "bg-bpf-primary-fixed",
    chipText: "text-bpf-on-primary-fixed",
  },
  {
    icon: "school",
    title: "Knowledge Weaving",
    description:
      "Bridging generational gaps through our 'Wisdom Exchange' mentorship programs.",
    chipBg: "bg-bpf-tertiary-fixed",
    chipText: "text-bpf-on-tertiary-fixed",
  },
  {
    icon: "paid",
    title: "Micro-Endowments",
    description:
      "Low-interest funding for regenerative start-ups owned by local women.",
    chipBg: "bg-bpf-secondary-fixed",
    chipText: "text-bpf-on-secondary-fixed",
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
              <span className="text-6xl font-black font-headline text-bpf-primary mb-2">
                94%
              </span>
              <span className="text-lg font-bold text-bpf-on-surface uppercase tracking-widest">
                Retention Rate
              </span>
              <p className="text-sm text-bpf-on-surface-variant mt-4 max-w-xs">
                Of our female-led cooperatives achieve financial independence
                within 18 months.
              </p>
            </div>
          </div>

          {/* Villages chip */}
          <div className="absolute -top-4 -right-4 bg-bpf-secondary-fixed p-6 rounded-[1.5rem] editorial-shadow max-w-[200px] leaf-shape-tr-bl">
            <span className="text-3xl font-bold text-bpf-on-secondary-fixed font-headline">
              450+
            </span>
            <p className="text-xs font-bold text-bpf-on-secondary-fixed-variant uppercase mt-1">
              Villages Reached
            </p>
          </div>

          {/* Testimonial chip */}
          <div className="absolute -bottom-8 -left-8 bg-bpf-surface-container-highest p-6 rounded-[1.5rem] editorial-shadow max-w-[220px]">
            <div className="flex -space-x-3 mb-3">
              <img
                alt="Profile photo"
                className="w-10 h-10 rounded-full ring-2 ring-white object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNvB48u2yRAZHoPTOvk3hq8mXPSwg8GUpgB3OlIc7p9z9KpliUPVQClz9lZt9DaBMf5Ufkt6PwJDsdK0Km9yMz90wprzNrZYfvHvuzbZ97SBPefClH9I2jQK4zEi1tWdC4WtNwDx6Ipodqu04bkxmefN1ZD3YznL6LCvKDIaI9GWC6hv_KB81QL6NvYH80nKaOu9btMCo-Nq7IEbaY2oVnvIZ_z_IIe-WoYD_Y498Az22AVBxMVKeWea1WGMcGPFJSjW_wx5_GCloc"
              />
              <img
                alt="Profile photo"
                className="w-10 h-10 rounded-full ring-2 ring-white object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3PPONGgIH68HP5G81d0JIgZZorI-tXhHIfSkAuF4lDDjwTGpQgnSvE5wLzCluXMStRapshC-EWFMKJBnP2SbPIV7wni-VMFblZu2I3RhDbL7VWSz0Oc7R9RKoHHYrt99ohdK0ixWZaQpyPKqdvlf9Zcp5yoEi1ubuSHJBAI7mWzVpocxKgfz8Itz0nBeFkvPenYqb_UXjiySD3bm4wlWTacteetXh-l6XxwSFTATTSsSMw1C9mwlBy7mUHUIR9iVw8S5NqmagUXSl"
              />
              <img
                alt="Profile photo"
                className="w-10 h-10 rounded-full ring-2 ring-white object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZVdqOiJiRh_NdTAxFel3PM_O6AU3WsFlDPZPiKx9o3V4W-IycLyGHO7NZzRK-Kwbd0ntN4dQZ6Af_SplNHqcQ-FVNw-IsleFJXlVTxjrcZMWNEypqvdsyKSxnjDRm6gL4KT4nOh7fmPbKmBaYnc7PVyJ-6hIQ2ivFJ5X8vyStlkOznb2unYiurqLDbXmnqmrGkJhR0JsjTUVAQrCAi1iaKDWJcUCBwynaUP2tLV7acDl1gy0uMdJbK8q_u0OxS-hH1_AuFviyGXZO"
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

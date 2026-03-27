const partners = [
  {
    name: "Kazi Women Foundation",
    icon: "woman_2",
    variant: "muted" as const,
    iconColor: "text-bpf-primary",
    textColor: "text-bpf-primary",
  },
  {
    name: "Balinda Childrens Foundation Uganda",
    icon: "child_care",
    variant: "accent" as const,
    bg: "bg-bpf-primary-fixed",
    iconColor: "text-bpf-on-primary-fixed",
    textColor: "text-bpf-on-primary-fixed",
  },
  {
    name: "Empty 1",
    variant: "empty" as const,
  },
  {
    name: "Empty 2",
    variant: "empty" as const,
  },
  {
    name: "Empty 3",
    variant: "empty" as const,
  },
  {
    name: "Empty 4",
    variant: "empty" as const,
  },
];

export function PartnersSection() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-8">
      <div className="text-center mb-16">
        <span className="text-bpf-secondary font-bold tracking-widest uppercase text-xs">
          COLLABORATION
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold font-headline mt-4">
          Our <span className="italic">Woven</span> Network of Partners
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
        {partners.map((partner) => {
          if (partner.variant === "empty") {
            return (
              <div
                key={partner.name}
                className="px-10 py-6 rounded-full flex items-center justify-center gap-2 border-2 border-dashed border-bpf-outline-variant bg-transparent opacity-50 transition-all duration-300 hover:opacity-100 hover:border-bpf-primary hover:text-bpf-primary cursor-pointer text-bpf-on-surface-variant"
              >
                <span className="material-symbols-outlined text-xl">
                  add
                </span>
                <span className="font-bold font-headline tracking-tight">
                  Partner Slot
                </span>
              </div>
            );
          }

          const isMuted = partner.variant === "muted";
          return (
            <div
              key={partner.name}
              className={`px-10 py-6 rounded-full flex items-center gap-3 transition-all duration-300 ${
                isMuted
                  ? "bg-bpf-surface-container grayscale opacity-60 hover:grayscale-0 hover:opacity-100"
                  : `${partner.bg} hover:scale-105 editorial-shadow`
              }`}
            >
              <span
                className={`material-symbols-outlined ${partner.iconColor} text-3xl`}
              >
                {partner.icon}
              </span>
              <span
                className={`font-bold ${partner.textColor} font-headline tracking-tight`}
              >
                {partner.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

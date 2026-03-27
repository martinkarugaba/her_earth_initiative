const partners = [
  {
    name: "GreenSeed",
    icon: "eco",
    variant: "muted" as const,
    iconColor: "text-bpf-primary",
    textColor: "text-bpf-primary",
  },
  {
    name: "GlobalReach",
    icon: "public",
    variant: "accent" as const,
    bg: "bg-bpf-primary-fixed",
    iconColor: "text-bpf-on-primary-fixed",
    textColor: "text-bpf-on-primary-fixed",
  },
  {
    name: "UnityForce",
    icon: "handshake",
    variant: "muted" as const,
    iconColor: "text-bpf-tertiary",
    textColor: "text-bpf-tertiary",
  },
  {
    name: "CivicPulse",
    icon: "diversity_2",
    variant: "accent" as const,
    bg: "bg-bpf-secondary-fixed",
    iconColor: "text-bpf-on-secondary-fixed",
    textColor: "text-bpf-on-secondary-fixed",
  },
  {
    name: "KindredCollab",
    icon: "groups",
    variant: "muted" as const,
    iconColor: "text-bpf-primary",
    textColor: "text-bpf-primary",
  },
  {
    name: "HeartLink",
    icon: "volunteer_activism",
    variant: "accent" as const,
    bg: "bg-bpf-tertiary-fixed",
    iconColor: "text-bpf-on-tertiary-fixed",
    textColor: "text-bpf-on-tertiary-fixed",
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

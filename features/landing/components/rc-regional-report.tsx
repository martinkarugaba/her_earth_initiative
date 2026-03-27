const districtCards = [
  {
    district: "Kyenjojo",
    detail:
      "Combatting tea plantation expansion through indigenous agroforestry buffer zones.",
    stat: "45 Women Groups",
    tone: "active" as const,
    icon: "forest",
    badge: "Active",
  },
  {
    district: "Kabarole",
    detail:
      "Protecting the crater lake ecosystems from landslides through deep-root bamboo planting.",
    stat: "2,400 Hectares Restored",
    tone: "highlight" as const,
    icon: "landscape",
    badge: "High Impact",
  },
  {
    district: "Ntoroko",
    detail:
      "Reforesting the Semliki river banks to prevent catastrophic seasonal flooding.",
    stat: "82% Flood Mitigation",
    tone: "urgent" as const,
    icon: "water_drop",
    badge: "Urgent",
  },
];

export function RcRegionalReport() {
  return (
    <section id="regional-impact" className="mt-20 md:mt-32 max-w-[1536px] mx-auto px-5 sm:px-8 lg:px-12">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-8 mb-16">
        <h2 className="text-[clamp(2.1rem,5vw,3.3rem)] font-black tracking-tight leading-tight text-bpf-primary-container max-w-2xl">
          Regional Challenges &amp;
          <br />
          <span className="text-bpf-secondary">Climate Action</span>
        </h2>

        <p className="text-bpf-on-surface-variant text-lg max-w-sm border-l-4 border-bpf-secondary-container pl-6 leading-relaxed">
          Targeted reforestation strategies tailored to the unique soil and social
          fabric of Western Uganda&apos;s most vulnerable districts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {districtCards.map((card) => {
          const highlighted = card.tone === "highlight";

          return (
            <article
              key={card.district}
              className={`group relative min-h-[450px] rounded-3xl p-8 md:p-10 flex flex-col justify-between transition-all duration-500 ${
                highlighted
                  ? "bg-bpf-primary-container text-bpf-on-primary"
                  : "bg-bpf-surface-container-low text-bpf-primary hover:bg-bpf-surface-container-high"
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-12">
                  <span
                    className={`material-symbols-outlined text-4xl ${
                      highlighted ? "text-bpf-secondary-fixed" : card.tone === "urgent" ? "text-bpf-tertiary-container" : "text-bpf-secondary"
                    }`}
                  >
                    {card.icon}
                  </span>
                  <span
                    className={`px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase ${
                      card.tone === "active"
                        ? "bg-bpf-secondary-container text-bpf-on-secondary-container"
                        : card.tone === "urgent"
                          ? "bg-bpf-tertiary-fixed text-bpf-on-tertiary-fixed-variant"
                          : "bg-bpf-secondary text-bpf-on-primary"
                    }`}
                  >
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-3xl font-bold mb-4">{card.district}</h3>
                <p
                  className={`leading-relaxed ${
                    highlighted ? "text-bpf-on-primary-container" : "text-bpf-on-surface-variant"
                  }`}
                >
                  {card.detail}
                </p>
              </div>

              <div className="mt-12 flex items-center justify-between z-10">
                <span
                  className={`text-sm font-bold ${
                    highlighted ? "text-bpf-secondary-fixed" : "text-bpf-primary"
                  }`}
                >
                  {card.stat}
                </span>
                <button
                  type="button"
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform ${
                    highlighted
                      ? "bg-bpf-secondary-fixed text-bpf-on-secondary-fixed"
                      : "bg-bpf-primary text-bpf-on-primary group-hover:translate-x-2"
                  }`}
                  aria-label={`Explore ${card.district} impact details`}
                >
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>

              {highlighted && (
                <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-bpf-secondary/10 rounded-full blur-3xl" />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

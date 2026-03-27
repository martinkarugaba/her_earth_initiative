import Image from "next/image";

const workshops = [
  {
    title: "Digital Agronomy",
    description: "Harnessing data for sustainable soil health and crop yields.",
    alt: "Girl in Uganda learning digital skills",
    image: "/images/womeninsidetraining.jpeg",
    offsetClass: "",
  },
  {
    title: "Community Governance",
    description: "Equitable decision-making frameworks for local leaders.",
    alt: "Group of young women in leadership training",
    image: "/images/womeninsidetraining.jpeg",
    offsetClass: "lg:mt-12",
  },
  {
    title: "Regenerative Design",
    description: "Applying permaculture principles to urban infrastructure.",
    alt: "Young woman working on regenerative design project",
    image: "/images/womeninsidetraining.jpeg",
    offsetClass: "",
  },
  {
    title: "Social Enterprise",
    description: "Building sustainable business models around community impact.",
    alt: "Young entrepreneurs planning a social enterprise",
    image: "/images/womeninsidetraining.jpeg",
    offsetClass: "lg:mt-12",
  },
];

export function WorkshopsGrid() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-8 text-bpf-on-surface">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-xl">
          <p className="font-label text-[11px] font-bold uppercase tracking-[0.4em] text-bpf-secondary mb-4">
            Hands-on Growth
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight font-headline">
            Workshops in <span className="text-bpf-primary italic">Action</span>
          </h2>
        </div>
        <button className="text-bpf-primary font-bold flex items-center gap-2 group">
          View all sessions
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
            arrow_right_alt
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {workshops.map((workshop, i) => (
          <div key={i} className={`space-y-6 ${workshop.offsetClass}`}>
            <div className="arch-frame h-80 bg-bpf-surface-container overflow-hidden shadow-lg group">
              <img
                alt={workshop.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                src={workshop.image}
              />
            </div>
            <div>
              <h4 className="font-bold text-lg font-headline">
                {workshop.title}
              </h4>
              <p className="text-sm text-bpf-on-surface-variant">
                {workshop.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

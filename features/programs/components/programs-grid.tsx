import Link from 'next/link';

const initiatives = [
  {
    image:
      "/images/womeninsidetraining.jpeg",
    alt: "Group of diverse youth collaborating on a creative project in a sunny park",
    shape: "leaf-shape-1",
    aspect: "aspect-[4/5]",
    badge: { text: "Active VSLA Groups", position: "bottom-4 right-4", bg: "bg-bpf-primary-fixed text-bpf-on-primary-fixed" },
    title: "Empowerment of youth, women, and girls",
    description:
      "Driving inclusion through academic scholarships, vocational skilling, and Village Savings and Loan Association (VSLA) groups.",
    offset: false,
    href: "/programs/empowerment",
  },
  {
    image:
      "/images/womenintraining.jpeg",
    alt: "Hands planting a small sapling into rich dark soil",
    shape: "leaf-shape-2",
    aspect: "aspect-[4/5]",
    badge: { text: "Environmental Care", position: "top-4 left-4", bg: "bg-bpf-secondary text-bpf-on-secondary" },
    title: "Climate Change and Environmental Protection",
    description:
      "Promoting climate-smart agriculture and extensive reforestation efforts to restore local ecosystems and build ecological resilience.",
    offset: true,
    href: "/programs/climate",
  },
  {
    image:
      "/images/childrenposeforaphoto.jpeg",
    alt: "Community health workers discussing wellness plans in a bright clinic",
    shape: "rounded-full",
    aspect: "aspect-square",
    badge: null,
    title: "Health and Wellness Initiatives",
    description:
      "Fostering healthy communities through strategic healthcare partnerships and a dedicated network of health change agents.",
    offset: false,
    href: "/programs/health",
  },
  {
    image:
      "/images/childrenreceiveshoolmaterials.jpeg",
    alt: "Modern eco-friendly small houses with solar panels",
    shape: "leaf-shape-2",
    aspect: "aspect-[4/5]",
    badge: null,
    title: "Community Development Projects",
    description:
      "Strengthening foundations through vital infrastructure projects, including access to clean water and communal facilities.",
    offset: false,
    href: "/programs/development",
  },
  {
    image:
      "/images/women-farming.jpeg",
    alt: "Local artisans showcasing handmade crafts in an open-air market",
    shape: "leaf-shape-1",
    aspect: "aspect-[4/5]",
    badge: { text: "Skill Development", position: "bottom-4 left-4", bg: "bg-bpf-tertiary-fixed-dim text-bpf-on-tertiary-fixed" },
    title: "Capacity Building",
    description:
      "Empowering individuals with the tools for success through targeted training sessions and essential life skills development.",
    offset: true,
    href: "/programs/capacity-building",
  },
  {
    image:
      "/images/womenatpigsty.jpeg",
    alt: "Children in a classroom looking excitedly at a book together",
    shape: "rounded-full",
    aspect: "aspect-square",
    badge: null,
    title: "Emergency Relief and Rehabilitation",
    description:
      "Providing immediate humanitarian aid during crises and supporting long-term rehabilitation and recovery for affected communities.",
    offset: false,
    href: "/programs/relief",
  },
];

export function ProgramsGrid() {
  return (
    <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
      {initiatives.map((item) => (
        <div
          key={item.title}
          className={`group relative flex flex-col ${
            item.offset ? "lg:translate-y-12" : ""
          }`}
        >
          {/* Image */}
          <div
            className={`${item.shape} overflow-hidden ${item.aspect} bg-bpf-surface-container-low mb-6 relative`}
          >
            <img
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              alt={item.alt}
              src={item.image}
            />
            {item.badge && (
              <div
                className={`absolute ${item.badge.position} ${item.badge.bg} px-4 py-2 rounded-full font-bold text-sm editorial-shadow`}
              >
                {item.badge.text}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="px-2">
            <h3 className="text-2xl font-headline font-bold text-bpf-on-surface mb-3">
              {item.title}
            </h3>
            <p className="text-bpf-on-surface-variant leading-relaxed mb-6">
              {item.description}
            </p>
            <Link
              className="text-bpf-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all"
              href={item.href}
            >
              Discover More{" "}
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}

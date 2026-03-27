const pillars = [
  {
    icon: "favorite",
    title: "Compassion",
    description:
      "We approach our work with empathy, kindness, and a deep commitment to alleviating suffering and improving lives.",
    iconBg: "bg-bpf-primary-container",
    iconText: "text-bpf-on-primary-container",
    shapeClass: "leaf-shape-tr-bl",
  },
  {
    icon: "bolt",
    title: "Empowerment",
    description:
      "We believe in empowering youth, women, and girls, equipping them with the social, economic, and financial support needed to overcome challenges and achieve self-sufficiency.",
    iconBg: "bg-bpf-secondary",
    iconText: "text-white",
    shapeClass: "leaf-shape-tl-br",
  },
  {
    icon: "verified_user",
    title: "Integrity",
    description:
      "We uphold the highest standards of integrity, transparency, and accountability in all our operations and interactions.",
    iconBg: "bg-bpf-primary",
    iconText: "text-bpf-on-primary",
    shapeClass: "leaf-shape-tr-bl",
  },
  {
    icon: "handshake",
    title: "Collaboration",
    description:
      "We recognize the power of collaboration and partnerships in driving positive change, and we actively seek opportunities to work together with like-minded organizations and individuals.",
    iconBg: "bg-bpf-tertiary-container",
    iconText: "text-bpf-on-tertiary-container",
    shapeClass: "leaf-shape-tl-br",
  },
  {
    icon: "diversity_3",
    title: "Inclusivity",
    description:
      "We embrace diversity and inclusivity, respecting the unique strengths, experiences, and perspectives of all individuals and communities we serve.",
    iconBg: "bg-bpf-primary-fixed-dim",
    iconText: "text-bpf-on-primary-fixed",
    shapeClass: "leaf-shape-tr-bl",
  },
];

export function FoundationalPillars() {
  return (
    <section className="bg-bpf-surface-container-low py-24 rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto px-8">
        {/* Section Header */}
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <span className="text-bpf-primary font-bold tracking-widest uppercase text-xs">
            OUR CORE VALUES
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-headline mt-4">
            The <span className="italic">Foundational</span> Pillars
          </h2>
        </div>

        {/* Pillar Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="group relative pt-12">
              {/* Floating Icon */}
              <div
                className={`absolute top-0 left-6 w-16 h-16 ${pillar.shapeClass} ${pillar.iconBg} z-10 flex items-center justify-center editorial-shadow`}
              >
                <span
                  className={`material-symbols-outlined ${pillar.iconText} text-3xl`}
                >
                  {pillar.icon}
                </span>
              </div>
              {/* Card Body */}
              <div className="bg-bpf-surface-container-lowest p-8 pt-12 rounded-[2rem] editorial-shadow transition-transform duration-500 group-hover:-translate-y-2 h-full">
                <h3 className="text-xl font-bold font-headline mb-4">
                  {pillar.title}
                </h3>
                <p className="text-bpf-on-surface-variant leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

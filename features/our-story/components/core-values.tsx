const values = [
  {
    icon: "favorite",
    title: "Compassion",
    description: "Empathy in every action, ensuring no one is left behind in the pursuit of progress.",
    colorClass: "hover:bg-bpf-primary-container",
    iconBgClass: "bg-bpf-primary/10",
    iconColorClass: "text-bpf-primary",
    shapeClass: "leaf-card",
  },
  {
    icon: "bolt",
    title: "Empowerment",
    description: "Providing the tools and agency for individuals to cultivate their own futures.",
    colorClass: "hover:bg-bpf-secondary",
    iconBgClass: "bg-bpf-secondary/10",
    iconColorClass: "text-bpf-secondary",
    shapeClass: "leaf-card-reverse",
  },
  {
    icon: "verified",
    title: "Integrity",
    description: "Honest stewardship of resources and radical transparency in all our initiatives.",
    colorClass: "hover:bg-bpf-tertiary-container",
    iconBgClass: "bg-bpf-tertiary/10",
    iconColorClass: "text-bpf-tertiary",
    shapeClass: "leaf-card",
  },
  {
    icon: "groups",
    title: "Collaboration",
    description: "Believing that collective wisdom far outweighs isolated effort.",
    colorClass: "hover:bg-bpf-primary-container",
    iconBgClass: "bg-bpf-primary/10",
    iconColorClass: "text-bpf-primary",
    shapeClass: "leaf-card-reverse",
  },
  {
    icon: "all_inclusive",
    title: "Inclusivity",
    description: "A seat at the table for every voice, honoring the diversity of human experience.",
    colorClass: "hover:bg-bpf-secondary",
    iconBgClass: "bg-bpf-secondary/10",
    iconColorClass: "text-bpf-secondary",
    shapeClass: "leaf-card",
  },
];

export function CoreValues() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 mb-16">
      <div className="text-center mb-20">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-bpf-on-surface">
          The Pillars of our <span className="italic">Growth</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {values.map((value) => (
          <div
            key={value.title}
            className={`p-8 bg-bpf-surface-container ${value.shapeClass} flex flex-col items-center text-center ${value.colorClass} group transition-colors duration-300`}
          >
            <div
              className={`w-12 h-12 rounded-full ${value.iconBgClass} flex items-center justify-center mb-6 group-hover:bg-white/20`}
            >
              <span
                className={`material-symbols-outlined ${value.iconColorClass} group-hover:text-white`}
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {value.icon}
              </span>
            </div>
            <h3 className="font-headline font-bold text-xl mb-4 group-hover:text-white text-bpf-on-surface">
              {value.title}
            </h3>
            <p className="text-sm text-bpf-on-surface-variant group-hover:text-white/80 leading-relaxed">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

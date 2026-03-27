const values = [
  {
    icon: "favorite",
    title: "Compassion",
    description: "Empathy for both the people and the ecosystems we serve.",
  },
  {
    icon: "bolt",
    title: "Empowerment",
    description: "Providing tools for youth and women to achieve self-sufficiency.",
  },
  {
    icon: "verified_user",
    title: "Integrity",
    description: "Unwavering transparency and accountability in all operations.",
  },
  {
    icon: "hub",
    title: "Collaboration",
    description: "Working together with like-minded partners for positive change.",
  },
  {
    icon: "diversity_1",
    title: "Inclusivity",
    description: "Embracing diversity and respecting unique community strengths.",
  },
];

export function CoreValues() {
  return (
    <section className="py-24 md:py-32 bg-bpf-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-bpf-primary mb-6">
            Our Core Values
          </h2>
          <p className="text-bpf-on-surface-variant max-w-2xl mx-auto text-base sm:text-lg">
            The fundamental principles guiding our stewardship of the land and service to the
            community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 lg:gap-16">
          {values.map((value) => (
            <div key={value.title} className="flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-bpf-secondary text-3xl mb-6">
                {value.icon}
              </span>
              <h3 className="text-lg font-bold text-bpf-primary mb-3">{value.title}</h3>
              <p className="text-sm text-bpf-on-surface-variant leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

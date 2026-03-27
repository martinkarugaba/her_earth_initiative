const options = [
  {
    icon: "volunteer_activism",
    title: "Volunteer Your Time",
    description: "Work on the ground with our community health agents, mentors, and environmental teams to make a direct impact.",
    action: "Become a Volunteer",
    color: "bg-bpf-primary-container text-bpf-on-primary-container",
    iconColor: "text-bpf-primary",
    hoverHover: "hover:bg-bpf-primary hover:text-bpf-on-primary",
  },
  {
    icon: "handshake",
    title: "Partner With Us",
    description: "Are you a local business or external organization? Let's collaborate to scale our reach and deliver essential services.",
    action: "Explore Partnerships",
    color: "bg-bpf-secondary-container text-bpf-on-secondary-container",
    iconColor: "text-bpf-secondary",
    hoverHover: "hover:bg-bpf-secondary hover:text-bpf-on-secondary",
  },
  {
    icon: "favorite",
    title: "Make a Donation",
    description: "Your financial support directly funds scholarships, clinical supplies, and climate-resilient agriculture packages.",
    action: "Donate Now",
    color: "bg-bpf-tertiary-container text-bpf-on-tertiary-container",
    iconColor: "text-bpf-tertiary",
    hoverHover: "hover:bg-bpf-tertiary hover:text-bpf-on-tertiary",
  },
  {
    icon: "campaign",
    title: "Advocate & Share",
    description: "Be our voice. Share our stories, engage with our campaigns on social media, and raise awareness in your network.",
    action: "Spread the Word",
    color: "bg-bpf-surface-container-highest text-bpf-on-surface",
    iconColor: "text-bpf-primary-fixed-dim",
    hoverHover: "hover:bg-bpf-primary-fixed hover:text-bpf-on-primary-fixed",
  }
];

export function InvolvementOptions() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-bpf-on-surface mb-4">
          Ways to <span className="italic">Engage</span>
        </h2>
        <p className="font-body text-lg text-bpf-on-surface-variant max-w-2xl mx-auto">
          Every contribution, large or small, roots our foundation deeper into the communities we serve. Choose how you want to grow with us.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {options.map((opt) => (
          <div 
            key={opt.title} 
            className={`p-10 leaf-card flex flex-col ${opt.color} ${opt.hoverHover} transition-all duration-300 group cursor-pointer editorial-shadow`}
          >
            <div className={`w-14 h-14 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center mb-8`}>
              <span className={`material-symbols-outlined text-3xl transition-transform group-hover:scale-110 ${opt.iconColor}`}>
                {opt.icon}
              </span>
            </div>
            <h3 className="font-headline text-2xl font-bold mb-4">{opt.title}</h3>
            <p className="font-body opacity-90 leading-relaxed mb-auto pb-8 text-sm">
              {opt.description}
            </p>
            <div className="font-bold text-sm tracking-widest uppercase flex items-center gap-2 mt-4 opacity-80 group-hover:opacity-100 transition-opacity">
              {opt.action}
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

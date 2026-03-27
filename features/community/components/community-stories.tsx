import Image from "next/image";

const stories = [
  {
    category: "Partner Spotlight",
    quote: "\"Seeing our tech transform a village's harvest was life-changing.\"",
    author: "Elena Vance",
    role: "CTO at Solara Systems",
    image: "/images/childrenreceiveshoolmaterials.jpeg",
    shapeClass: "leaf-card-reverse",
  },
  {
    category: "Youth Skilling",
    quote: "\"I didn't just learn to farm; I learned how to lead my peers.\"",
    author: "Amara Okafor",
    role: "Junior Restoration Officer",
    image: "/images/women-farming.jpeg",
    shapeClass: "leaf-card",
  },
  {
    category: "Local Impact",
    quote: "\"Our soil is alive again. The arches brought back the rain.\"",
    author: "Marcus Thorne",
    role: "Land Steward",
    image: "/images/womenatpigsty.jpeg",
    shapeClass: "leaf-card-reverse",
  },
];

export function CommunityStories() {
  return (
    <section className="py-32 px-8 max-w-7xl mx-auto text-bpf-on-surface">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-xl">
          <span className="font-label text-xs font-bold uppercase tracking-[0.3em] text-bpf-secondary mb-4 block">
            Voices of Change
          </span>
          <h2 className="font-headline text-4xl font-extrabold text-bpf-on-surface">
            Voices of <span className="italic text-bpf-primary">Resilience</span>
          </h2>
        </div>
        <button className="group flex items-center gap-4 font-bold text-sm tracking-widest uppercase">
          View All Stories
          <span className="w-12 h-12 rounded-full border border-bpf-surface-variant flex items-center justify-center group-hover:bg-bpf-primary group-hover:text-white transition-all text-bpf-on-surface">
            <span className="material-symbols-outlined">arrow_forward</span>
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {stories.map((story, i) => (
          <article key={i} className="group cursor-pointer">
            <div
              className={`relative overflow-hidden ${story.shapeClass} mb-8 aspect-video editorial-shadow`}
            >
              <img
                alt={story.category}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src={story.image}
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-[10px] tracking-widest uppercase text-bpf-on-surface">
                {story.category}
              </div>
            </div>
            <h4 className="text-2xl font-bold mb-3 group-hover:text-bpf-primary transition-colors font-headline">
              {story.quote}
            </h4>
            <p className="text-bpf-on-surface-variant mb-6 italic leading-relaxed">
              {story.author}, {story.role}
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-bpf-secondary" />
              <span className="text-xs font-bold uppercase tracking-widest">
                Read Journey
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

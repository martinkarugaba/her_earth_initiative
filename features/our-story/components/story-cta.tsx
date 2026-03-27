export function StoryCta() {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-32">
      <div className="signature-gradient arch-shape p-12 lg:p-24 text-center text-white relative overflow-hidden">
        {/* Decorative Background Icon */}
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
          <span 
            className="material-symbols-outlined text-[20rem]"
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            nature
          </span>
        </div>

        {/* Content */}
        <h2 className="font-headline text-4xl md:text-6xl font-extrabold mb-8 relative z-10">
          Be Part of the <span className="italic text-bpf-primary-fixed">Growth</span>
        </h2>
        <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-12 relative z-10 font-body">
          Whether you give time, resources, or voice, you are the pillar that
          holds our foundation high.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-6 relative z-10">
          <button className="bg-white text-bpf-primary px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-95 transition-transform duration-200 editorial-shadow">
            Join Our Network
          </button>
          <button className="bg-bpf-primary-fixed text-bpf-on-primary-fixed px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-95 transition-transform duration-200 editorial-shadow">
            Volunteer Today
          </button>
        </div>
      </div>
    </section>
  );
}

export function MomentumCta() {
  return (
    <section className="px-8 max-w-7xl mx-auto mb-20 text-bpf-on-surface">
      <div className="bg-bpf-primary-container text-white arch-shape p-16 md:p-24 relative overflow-hidden flex flex-col items-center text-center editorial-shadow">
        {/* Decorative blur effect */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-bpf-primary opacity-20 blur-3xl -mr-20 -mt-20 pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <span className="font-label text-xs font-bold uppercase tracking-[0.4em] mb-8 block text-bpf-primary-fixed">
            The Future is Rooted
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tighter font-headline text-white">
            Ready to <span className="italic text-bpf-primary-fixed">Weave</span> Your Story with Ours?
          </h2>
          <p className="text-lg opacity-90 mb-12 text-bpf-on-primary-container leading-relaxed">
            Join our Empowerment Ecosystem today. Whether as a donor, partner, or
            volunteer, your involvement scales hope.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-12 py-6 rounded-full bg-bpf-secondary text-white font-bold text-sm tracking-widest uppercase shadow-2xl transition-all duration-300 active:scale-95 hover:shadow-xl">
              Moment of Growth
            </button>
            <button className="px-12 py-6 rounded-full border-2 border-bpf-primary-fixed text-bpf-on-primary-fixed font-bold text-sm tracking-widest uppercase hover:bg-bpf-primary-fixed hover:text-bpf-primary transition-all">
              Partner Proposal
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

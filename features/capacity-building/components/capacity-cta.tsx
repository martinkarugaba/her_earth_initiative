export function CapacityCta() {
  return (
    <section className="py-32 px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto leaf-shape-reverse bg-[#0F5238] p-12 lg:p-24 relative overflow-hidden">
        <div className="relative z-10 text-center text-white max-w-2xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter mb-8 italic font-headline">
            Ready to grow your roots?
          </h2>
          <p className="text-lg mb-12 opacity-90 leading-relaxed font-body">
            Join our next cohort of community architects and start building the
            foundation for a sustainable future.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-white text-[#0F5238] px-10 py-5 rounded-full font-bold hover:bg-bpf-surface-container-lowest transition-colors active:scale-95 text-sm uppercase tracking-widest shadow-xl">
              Apply for Fellowship
            </button>
            <button className="border-2 border-white/50 text-white px-10 py-5 rounded-full font-bold hover:bg-white/10 transition-colors active:scale-95 text-sm uppercase tracking-widest">
              Sponsor a Student
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 organic-blob pointer-events-none" />
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/5 organic-blob pointer-events-none" />
      </div>
    </section>
  );
}

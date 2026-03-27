export function HealthHero() {
  return (
    <section className="relative px-6 lg:px-12 py-16 lg:py-24 max-w-7xl mx-auto no-line-section">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <span className="text-bpf-primary font-bold tracking-[0.4em] text-[10px] uppercase block mb-4">ROOTED IN CARE</span>
          <h1 className="text-bpf-on-surface font-headline font-extrabold text-5xl lg:text-7xl leading-[1.1] tracking-tight mb-8">
            Healing Together, <span className="text-bpf-primary italic">Rooted</span> in Care
          </h1>
          <p className="text-bpf-on-surface-variant text-lg lg:text-xl leading-relaxed max-w-xl mb-10 font-body">
            We build bridges to wellness through compassionate partnerships, creating a woven sanctuary where healthcare is a shared community journey.
          </p>
          <div className="flex flex-wrap gap-4 font-label">
            <button className="signature-gradient text-white px-8 py-4 rounded-full font-bold shadow-xl hover:scale-95 transition-transform active:scale-90 flex items-center gap-2">
              Join the Program
            </button>
            <button className="bg-bpf-surface-container-high text-bpf-primary px-8 py-4 rounded-full font-bold hover:bg-bpf-surface-container-highest transition-colors active:scale-95">
              Our Approach
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="leaf-shape overflow-hidden shadow-2xl aspect-[4/5] bg-bpf-surface-container">
                <img alt="African health professional providing care" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvnbcSg1m8Q7tRy533JIpZ5s3iie1MzZUJCJ16BH_oS4LxxQuJ2VP30LEAsDBlXtTzqgx073T_pcuu5e8JSMEf1SZHiU0wvkcJqaRrBg4PTudtwhRZBiLQ9xNfCPXnk0GLsDmfAsGLut0UW1RPeUYnSJEjMALeR4suOZZls_u4nlA0Ii8EgCO46GenZPRffA6pCEl-zm9af1RVc5yW5z36F-Smah92iLOnrTgJoStyTA62tFRrmHQHzwkKo38oH7sXB4wbnRlzrefh"/>
          </div>
          <div className="absolute -bottom-8 -left-8 w-48 h-48 organic-blob bg-bpf-secondary-container/30 backdrop-blur-sm -z-10"></div>
          <div className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl z-20 max-w-[180px] border border-bpf-primary/5">
            <p className="text-xs font-bold text-bpf-primary mb-1 uppercase tracking-widest italic text-center">Our Promise</p>
            <p className="text-sm font-semibold text-stone-700 italic text-center font-body">&ldquo;Dignified care for every neighbor.&rdquo;</p>
          </div>
        </div>
      </div>
    </section>
  );
}

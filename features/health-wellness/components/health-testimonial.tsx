export function HealthTestimonial() {
  return (
    <section className="bg-bpf-surface-container-low py-32 px-8 lg:px-24 relative overflow-hidden no-line-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <div className="arched-portrait overflow-hidden shadow-2xl aspect-[3/4] bg-bpf-surface-container-highest border-8 border-white/50">
              <img alt="Portrait of happy community member Adila" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4DW2HDW6-zp7ofHk9UvyDvtmcC8TYJ7ylvZ8wapidgO2blYIy0dlUrY5NEvoKgwnJ3M_rLQv9FATgdI0SVKG2cAoPvKlsPZnTZ9CKNugM0vPtx-8GELOGll0MwLwLdGVM15TfOdbO56-20ySY7-Zg3I28MzRgMKmaK5eyUR00-Ij0ucv9xZIWCSzZrhbur8yJ4rBydETw7E035TQZLL0Wk5xegg31EZu-iSeemRUPKqFSqdiCGOxyUQ3P0A4e-0y0xaLlQPTMItBJ"/>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 organic-blob bg-bpf-primary/20 backdrop-blur-sm -z-10"></div>
          </div>
          <div className="lg:col-span-7">
            <span className="material-symbols-outlined text-bpf-primary text-7xl mb-10 opacity-40">format_quote</span>
            <blockquote className="text-3xl md:text-5xl font-headline font-extrabold text-bpf-on-surface leading-[1.2] mb-12 italic">
              "I used to walk hours for basic checkups. Now, Blessed Pillars has brought the <span className="text-bpf-primary underline decoration-bpf-primary/30 underline-offset-8">healing</span> to our doorstep, making us feel seen and valued."
            </blockquote>
            <div className="flex items-center gap-6">
              <div className="h-px w-16 bg-bpf-primary/30"></div>
              <div>
                <div className="text-xl font-bold text-bpf-on-surface font-headline">Adila Okoro</div>
                <div className="text-sm font-bold text-bpf-secondary uppercase tracking-[0.3em] font-label">Community Member, Wakiso District</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

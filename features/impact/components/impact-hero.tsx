export function ImpactHero() {
  return (
    <section className="max-w-7xl mx-auto px-8 mb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Column */}
        <div className="lg:col-span-7">
          <span className="font-label text-xs font-bold tracking-[0.2em] text-bpf-primary uppercase mb-4 block">
            Our Shared Legacy
          </span>
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-bpf-on-surface leading-[1.1] mb-8">
            The Ripple Effect of{" "}
            <span className="text-bpf-primary italic">Empathetic</span> Growth.
          </h1>
          <p className="text-bpf-on-surface-variant text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
            We believe in a world where data informs but empathy drives. Explore
            how our collective efforts are cultivating sustainable futures
            across the globe.
          </p>
          <div className="flex gap-4">
            <button className="bg-bpf-primary text-bpf-on-primary px-8 py-4 rounded-full font-bold flex items-center gap-2 editorial-shadow hover:translate-y-[-2px] transition-all">
              Join Our Mission
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Image Column */}
        <div className="lg:col-span-5 relative">
          <div className="organic-mask w-full aspect-[4/5] bg-bpf-surface-container-highest overflow-hidden relative">
            <img
              alt="Community members working together in a lush green sustainable garden"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyTbU0sxWqbd2k278aLcevuqfcI2Jhs-gNV5jA_LZo9txiHdMj1lA6zam0bVdzb_8ZZu1zupa4M0LykfO3FlcYKqaTALi7WPy228h3mWcFGwfacCLMbf39fnfwGzqUlFZO9ftty-NyGEGsD6lDyHCPcB61ZAYXkMQOigCCIjRBw_7ZX-ib-AvoulDC2lEwY2caUL2QCN7W6MjFeI3QFLGWsgO8sK1fwaoi9QG93kCYkIaWY_gmXvSya0vuJ4vDtlPe6IhQHUBAIU6n"
            />
            {/* Floating Impact Chip */}
            <div className="absolute bottom-8 left-8 bg-bpf-surface-container-lowest p-6 rounded-[1.5rem] editorial-shadow flex items-center gap-4 max-w-[200px]">
              <div className="w-12 h-12 rounded-full bg-bpf-primary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-bpf-on-primary-fixed">
                  eco
                </span>
              </div>
              <div>
                <div className="text-2xl font-bold text-bpf-on-surface">
                  15k+
                </div>
                <div className="text-xs text-bpf-on-surface-variant font-medium">
                  Lives Touched
                </div>
              </div>
            </div>
          </div>
          {/* Decorative blur */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-bpf-secondary/10 rounded-full blur-3xl -z-10" />
        </div>
      </div>
    </section>
  );
}

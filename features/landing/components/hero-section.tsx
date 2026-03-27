export function HeroSection() {
  return (
    <section className="relative max-w-7xl mx-auto px-8 py-16 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      {/* Text Column */}
      <div className="z-10">
        <div className="inline-block px-4 py-1.5 bg-bpf-primary-fixed text-bpf-on-primary-fixed rounded-full text-xs font-bold tracking-widest uppercase mb-6">
          Women-Led Growth
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8 text-bpf-on-surface font-headline">
          Cultivating{" "}
          <span className="text-bpf-primary italic">sustainable</span> futures
          through empathy.
        </h1>
        <p className="text-lg md:text-xl text-bpf-on-surface-variant leading-relaxed max-w-xl mb-10">
          Blessed Pillars Foundation empowers communities by weaving together
          traditional wisdom and modern innovation to create lasting social
          impact.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="px-8 py-4 bg-bpf-primary text-bpf-on-primary rounded-full font-bold signature-gradient editorial-shadow hover:opacity-90 transition-opacity">
            Join Our Mission
          </button>
          <a
            className="px-8 py-4 text-bpf-primary font-bold flex items-center gap-2 hover:translate-x-1 transition-transform"
            href="#programs"
          >
            Explore Our Programs
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>
      </div>

      {/* Asymmetric Hero Visuals */}
      <div className="relative">
        {/* Background blur blob */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-bpf-secondary-fixed rounded-full mix-blend-multiply blur-3xl opacity-30" />

        <div className="relative z-10 grid grid-cols-2 gap-4">
          <div className="leaf-shape-tl-br overflow-hidden editorial-shadow h-80">
            <img
              alt="Confident woman professional in community leadership"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBNgjdoOBkCurUrEu8BZZF9sF6_9yteNFvDmnx15tXOBbmoDMv9IPLkzr8UXH7S2N1mmoHERkd85-S9xkMMMX0ZRU2GiKlZrAsxXUyh7jy2uQPtUO9R2VmCXqeBxP-qfk33jW5-8KXtxgJltnoP6xegaFxT2yc6j4hOOcbud74tPS2hUMWjcG0PstvaSLCko_yhv_UvjjL4iBrYFS5OBdx9hZtLJ4O3WdGU6OtrfdOJujCNAkglcvJSR_0iyPt1i2Jw4uJZ1c0UScF"
            />
          </div>
          <div className="leaf-shape-tr-bl overflow-hidden editorial-shadow h-64 mt-12">
            <img
              alt="Lush green garden representing sustainable growth"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaUrCpU0NY5s5CtmaL1GLr7dgXIXKwjoG_0ARYW6fML27hG8LPB0adNERIO9HH04w8CMozEchbLyb_D5Fi3x7itDiapLLS9tZPfvTNyXCcpiPeBfzG1CiXlPdw2SD6tJNDcGVJAr3b94oJXH6Zi3-50ILjzNF0Ymku5Hb0Y5xqaJr89Iao1PvQLkP9skuP6HZqWEQN-SUuOnOFn8e9wI4mCjTYJP8jkTKib7Y7ZthFMI6ko3vTxoSqz4p8gq7zI7yULDQdkK5yVdIJ"
            />
          </div>
        </div>

        {/* Impact Chip Overlap */}
        <div className="absolute bottom-8 left-8 md:-left-8 z-20 bg-bpf-surface-container-highest p-6 rounded-[1.5rem] editorial-shadow max-w-[240px]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-bpf-primary-fixed rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-bpf-on-primary-fixed">
                eco
              </span>
            </div>
            <span className="text-2xl font-bold font-headline text-bpf-on-surface">
              12k+
            </span>
          </div>
          <p className="text-sm text-bpf-on-surface-variant font-medium">
            Hectares of sustainable farmland restored this year.
          </p>
        </div>
      </div>
    </section>
  );
}

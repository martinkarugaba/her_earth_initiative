export function OurStoryHero() {
  return (
    <section className="relative px-6 py-20 lg:py-32 max-w-7xl mx-auto flex flex-col items-center text-center">
      {/* Background blurs */}
      <div className="absolute -top-10 -left-10 w-64 h-64 bg-bpf-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-40 -right-20 w-96 h-96 bg-bpf-secondary/5 rounded-full blur-3xl" />

      {/* Header text */}
      <span className="font-label text-xs font-bold tracking-[0.3em] uppercase text-bpf-primary mb-6 block">
        Rooted in Hope
      </span>
      <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-bpf-on-surface leading-[1.1] max-w-4xl">
        Growing with <span className="italic text-bpf-secondary">Community</span> since 2020
      </h1>
      <p className="mt-8 font-body text-lg md:text-xl text-bpf-on-surface-variant max-w-2xl leading-relaxed">
        Blessed Pillars Foundation was born from a simple belief: that every
        community holds the seeds of its own flourishing. We are the water and
        the light that helps them bloom.
      </p>

      {/* Hero Image */}
      <div className="mt-16 w-full max-w-5xl arch-shape h-[400px] md:h-[600px] overflow-hidden relative editorial-shadow">
        <img
          className="w-full h-full object-cover"
          alt="Lush green garden landscape with stone arches"
          src="/images/womeninfloricultew.jpeg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bpf-primary/20 to-transparent" />
      </div>
    </section>
  );
}

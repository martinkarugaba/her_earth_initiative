const placeholderCount = 5;

export function PartnersSection() {
  return (
    <section id="partners" className="py-24 md:py-32 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1536px] mx-auto">
        <div className="text-center mb-16">
          <p className="text-[11px] tracking-[0.2em] uppercase text-bpf-on-surface-variant font-bold mb-4">
            Our Network
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-bpf-primary-container opacity-60">
            Building Strategic Partnerships
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 lg:gap-24 opacity-20 hover:opacity-40 transition-opacity duration-1000">
          {Array.from({ length: placeholderCount }).map((_, i) => (
            <div
              key={i}
              className="w-24 h-8 sm:w-32 sm:h-12 bg-bpf-primary/30 rounded-lg animate-pulse"
              style={{
                animationDelay: `${i * 200}ms`,
                animationDuration: '3s'
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

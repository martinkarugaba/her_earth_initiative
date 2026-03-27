const collaborators = ["WWF Uganda", "NEMA", "Kabarole District", "USAID", "IUCN"];

export function PartnersSection() {
  return (
    <section id="partners" className="py-24 md:py-32 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1536px] mx-auto">
        <div className="text-center mb-16">
          <p className="text-[11px] tracking-[0.2em] uppercase text-bpf-on-surface-variant font-bold mb-4">
            Our Woven Network
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-bpf-primary-container opacity-60">
            Collaborating for a Greener Tomorrow
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-700">
          {collaborators.map((name) => (
            <span
              key={name}
              className="text-lg sm:text-2xl font-black tracking-tight text-bpf-primary"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

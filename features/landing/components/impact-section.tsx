import Image from "next/image";

const footprintStats = [
  {
    image: "/images/man-planting-seedlings.jpg",
    imageAlt: "Close up of a vibrant green tree sapling",
    value: "15k+",
    description: "Thousands of seedlings distributed to smallholder farmers",
  },
  {
    image: "/images/womeninsidetraining.jpeg",
    imageAlt: "Group of people in a meeting",
    value: "500+",
    description: "Hundreds trained in natural resource protection and agroforestry",
  },
  {
    image: "/images/childrenposeforaphoto.jpeg",
    imageAlt: "Clean water running into a vessel",
    value: "12k",
    description: "Thousands reached with integrated health and wellness services",
  },
];

export function ImpactSection() {
  return (
    <section id="impact-achievements" className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 bg-bpf-surface-container-lowest relative overflow-hidden">
      <div
        className="absolute top-0 right-0 w-72 h-72 md:w-[32rem] md:h-[32rem] bg-bpf-secondary/5 -translate-y-1/2 translate-x-1/2"
        style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
      />
      <div className="absolute bottom-0 left-0 w-64 h-64 arched-mask bg-bpf-primary/5 opacity-40" />

      <div className="max-w-[1536px] mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-[11px] tracking-[0.2em] uppercase text-bpf-secondary font-bold mb-4">
            Measurable Change
          </p>
          <h2 className="text-[clamp(2rem,5vw,3.3rem)] font-black text-bpf-primary-container tracking-tight">
            Our Footprint of Resilience
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {footprintStats.map((item) => (
            <article key={item.value} className="text-center group">
              <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-8 rounded-full overflow-hidden editorial-shadow">
                <Image width={1200} height={1200} src={item.image} alt={item.imageAlt} className="w-full h-full object-cover" />
              </div>
              <p className="text-[64px] md:text-[80px] font-black text-bpf-primary-container leading-none mb-4 group-hover:text-bpf-secondary transition-colors">
                {item.value}
              </p>
              <div className="h-1 w-20 bg-bpf-secondary-container mx-auto mb-6" />
              <p className="text-lg md:text-xl font-bold text-bpf-on-surface-variant max-w-sm mx-auto">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

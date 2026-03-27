import Image from "next/image";

const footprintStats = [
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuACskJbNIRUmMgzQqFlAB47Z0YUv1kTpX_8aHnmWvaPZalz0X-46SCyXBJqIEFFLbmRd4iqzRVKXdRFb7h-6bYUC8ZG_KELAh2YsXUYtffVZyUlyu0YCHxBdr-BviTSSHW3gAtXwCb9AK2xR5DUm3TwBFRFJzJ-vLHhcG9s8SBgfevTzfZI-zDTj2mjE8egqKg_kMQNDSCHbpWPwEYqEPNlgcf3UCdjfreD99idh5uILsYD7Wp1nuQj5rejDGnpxdoqG7jV6wYOTgZb",
    imageAlt: "Close up of a vibrant green tree sapling",
    value: "15k+",
    description: "Thousands of seedlings distributed to smallholder farmers",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCGZ9QitbHCWznjOWxgmtIQA1skrVjJHWqvHZQG3NfHwNvYviC6Z7M5fobevuNminCwIjfPO3YeQNsi5STh9YVpTim8-PUEm4b8onFXVr_u6p1aqt6YQWd3vgcOphjbePgWkcGbK0VJoCDGQLOn0leKSRR3t-meG8KJCVx9QQF17e8o3hdA4EHnaG8SxRjFqIo6gd3ik2WtHW8TOG2NnDbaFVUhPXLnKJylsSV9A-q_aRPGH5TPqpK2iDQUMlyyL3-0fmefVMFeuwmF",
    imageAlt: "Group of people in a meeting",
    value: "500+",
    description: "Hundreds trained in natural resource protection and agroforestry",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCYVBw4r7wGHlybjFCmN3ns1_uxGLHt03WN0ahcSlGcsouWi5gJAC86tgnmXmmZTBMOPAuQ-BC9gddEQKA9nwe4JtRNy0InCTbiXDKarYhLaKaqAl_evARZD2D2JAAUFMtAjsjqbuEq8bosAKuJi083rNUvceAQ_vVbF0qdQZw6JJrCuVWpJ-rhFaZwMD3EeuVwcwpwS0zJjzOXcAj9NY8DX3t43l9N6CbDwoz4WqOWWJIK4GBCIrEi8AQo_wxcJcTZBj5RMkSj2PYA",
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

import Image from "next/image";

export function CommunityHero() {
  return (
    <section className="px-8 max-w-7xl mx-auto mb-24 relative">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Text Content */}
        <div className="z-10">
          <span className="font-label text-xs font-bold uppercase tracking-[0.3em] text-bpf-secondary mb-4 block">
            The Collective Path
          </span>
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-bpf-on-surface leading-[1.1] tracking-tighter mb-8">
            The Empowerment <br />
            <span className="italic text-bpf-primary">Ecosystem</span>
          </h1>
          <p className="text-xl text-bpf-on-surface-variant leading-relaxed max-w-lg mb-10">
            We don&apos;t just plant seeds; we cultivate the soil. By bridging
            partner expertise with local resilience, we create a living network
            where growth is shared and impact is permanent.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-10 py-5 rounded-full bg-bpf-secondary text-white font-bold text-sm tracking-widest uppercase shadow-xl hover:shadow-2xl transition-all duration-300 active:scale-95">
              Partner With Us
            </button>
            <div className="flex items-center gap-3 px-6 py-4 rounded-full bg-bpf-surface-container border-none">
              <span className="material-symbols-outlined text-bpf-primary">
                diversity_3
              </span>
              <span className="font-bold text-sm text-bpf-on-surface">
                420+ Global Partners
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Image with Overlay */}
        <div className="relative">
          <div className="arch-shape w-full aspect-[4/5] bg-bpf-surface-container-highest overflow-hidden editorial-shadow">
            <img
              alt="Community Collaboration"
              className="w-full h-full object-cover grayscale-[20%] sepia-[10%]"
              src="/images/childrenposeforaphoto.jpeg"
            />
          </div>
          {/* Impact Floating Chip */}
          <div className="absolute -bottom-8 -left-8 bg-bpf-surface-container-lowest p-8 rounded-xl editorial-shadow max-w-xs leaf-card text-bpf-on-surface">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-bpf-primary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-bpf-primary">
                  trending_up
                </span>
              </div>
              <span className="font-bold text-lg leading-tight">
                Climate <br />
                Resilience
              </span>
            </div>
            <p className="text-sm text-bpf-on-surface-variant">
              Partnerships led to a 40% increase in sustainable yield across our
              pilot regions this year.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

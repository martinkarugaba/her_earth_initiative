import Image from "next/image";

export function MissionSnapshotSection() {
  return (
    <section id="mission-snapshot" className="py-20 md:py-24 bg-bpf-surface-container-low overflow-hidden">
      <div className="max-w-[1536px] mx-auto px-5 sm:px-8 lg:px-12 relative">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <div className="md:w-1/2 relative flex justify-center">
            <div className="w-[320px] h-[420px] sm:h-[480px] arched-mask overflow-hidden editorial-shadow z-10">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfOtCc9n1g6upbyS1D4H2pBiKsOm7LSCAbyzLo5Ii8W2b5EA36KhwmBmSlyil6Ekg670NOAzOrE_Vqx_ExZEbhYSFWU3-PMKeh8AolwHwJO8UuPOJJBtFgsLAow21Jvx9jK3dbgl9XoeUC0ziZl-J0cq_JAcUwUduPAaAztEu9POn0NQmb2-H_stGZGiZt39o-lGyQOiQqmLlx43ipFLJZFP9ql6mybZ-mNoP0Sf39Hky7ia7aw4ZGRbwka4fIaexN7v1lwJmQRQWM"
                alt="Ugandan women planting seedlings in a forest nursery"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-10 -right-4 w-52 h-52 sm:w-64 sm:h-64 bg-bpf-secondary-container rounded-full flex items-center justify-center p-8 rotate-[10deg] editorial-shadow">
              <span className="material-symbols-outlined text-5xl sm:text-6xl text-bpf-on-secondary-container">
                eco
              </span>
            </div>

            <div
              className="absolute top-10 -left-8 sm:-left-10 w-32 h-32 sm:w-40 sm:h-40 bg-bpf-primary-container opacity-20"
              style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
            />
          </div>

          <div className="md:w-1/2">
            <p className="text-[11px] tracking-[0.2em] uppercase font-bold text-bpf-secondary mb-6">
              Our Essence
            </p>
            <h2 className="text-[clamp(2.2rem,5vw,3.4rem)] font-black text-bpf-primary-container leading-tight mb-8">
              Guided by the Earth,
              <br />
              Rooted in Community.
            </h2>
            <p className="text-xl md:text-2xl text-bpf-on-surface-variant font-medium leading-relaxed italic max-w-2xl">
              &quot;Protecting natural resources, building community resilience, and creating
              sustainable livelihoods through women- and youth-driven environmental
              action in Kabarole, Ntoroko, and Kyenjojo.&quot;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
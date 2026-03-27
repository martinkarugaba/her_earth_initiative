import Image from "next/image";

export function DonateHero() {
  return (
    <section className="px-5 sm:px-8 lg:px-12 py-16 md:py-20 max-w-[1536px] mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <span className="text-[11px] tracking-[0.08em] text-bpf-secondary font-bold uppercase mb-4 block">
            Climate Stewardship
          </span>
          <h1 className="text-[clamp(3rem,9vw,6.2rem)] font-black text-bpf-primary leading-[0.9] tracking-tight mb-8">
            Seed a Future.
            <br />
            Protect the
            <br />
            Canopy.
          </h1>
          <p className="text-lg md:text-xl text-bpf-on-surface-variant max-w-xl leading-relaxed mb-10">
            Your contribution directly fuels women-led reforestation across Western Uganda.
            Every gift is a pillar of resilience for the ecosystems that sustain our
            communities.
          </p>

          <div className="inline-flex items-center gap-3 bg-bpf-surface-container-low px-5 py-3 rounded-full">
            <span className="material-symbols-outlined text-bpf-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
              verified_user
            </span>
            <span className="text-xs sm:text-sm font-bold text-bpf-on-surface">
              2024 Transparency Platinum Badge
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="overflow-hidden aspect-[4/5] bg-bpf-surface-container-high rounded-[9999px_9999px_0_0]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPkGWFBlP6pxeBDxRAgcF0ZN7MUqLepMyWs0xjMq8hTilAhLt72tkf4Vz5FnAF5mLT-SYvG0YGlKSc1Ry8tGbXpnubi_iSs40GUEbQ9vyz6gIeeQf1o1jtutDqyOU2mHa6sVnDAOAexy8vC74m7UsR2IgimCCT4POtFrnUA59WXbn3gReWbul4370aTtO0rGwTtRY0qIKdfunLQ3AEH7d7Oe-QrcyPv35eieQQVd_n-UqwIpBzVOX6hEoG1ln0l-jm9Fo0YUk37PN8"
              alt="Dramatic aerial view of lush tropical canopy in Uganda with morning mist"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -bottom-10 -left-6 sm:-left-10 hidden md:flex w-40 h-40 sm:w-48 sm:h-48 bg-bpf-tertiary-container rounded-full items-center justify-center p-8 text-center">
            <span className="text-bpf-on-tertiary-fixed text-xs sm:text-sm font-bold leading-tight">
              85% Goes Directly to the Ground
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

export function ProgramsGrid() {
  return (
    <section className="py-32 bg-bpf-primary-container text-bpf-surface">
      <div className="px-5 sm:px-8 lg:px-24 mb-20 text-center max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold mb-8 leading-tight">
          Interconnected <br />
          Systems of Care
        </h2>
        <p className="text-xl text-bpf-primary-fixed-dim/80">
          Our programs don't exist in silos; they are the woven fibers of a singular mission.
        </p>
      </div>
      <div className="px-8 lg:px-24 grid md:grid-cols-3 gap-12">
        {/* Capacity Building */}
        <div className="relative group">
          <div className="mb-8 rounded-full aspect-square overflow-hidden border-2 border-bpf-primary-fixed-dim/20 p-4">
            <img
              className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform"
              alt="Technical workshop with charts and tools on a rustic wooden table with hands pointing at a plan"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyxFAzv97ffespPdFscLucbDI5SmXC5ihh79c6_36I0ZEtDzmBvlPu0YRB1eL9sTJO9GXNjzJww-8aBh-gJSoWDNudRIUX4niZQCZWExxXwvW7hjdYDWpU-6SmaQrxjHIsl9o3eDugvJo8UZ00dHMoNNFTfCLdpjOmCwuBPvsioAfnnxf514UKFxoNgj8_AkGQS1w9QJqsbfwr-O8mn5mP864WqlBVvjsGu5PxEfk0Yl5EpDGQzx5EIkwq5HPtyH5h6PFgHt94OcwW"
            />
          </div>
          <h3 className="text-3xl font-bold mb-4 text-bpf-primary-fixed">Capacity Building</h3>
          <p className="text-bpf-primary-fixed-dim/70 leading-relaxed mb-6">
            Equipping NGOs and local stakeholders with the structural governance needed to scale
            impact.
          </p>
          <span
            className="material-symbols-outlined text-4xl text-bpf-secondary-container"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            architecture
          </span>
        </div>
        {/* Health & Wellness */}
        <div className="relative group mt-16 md:mt-32">
          <div className="mb-8 rounded-full aspect-square overflow-hidden border-2 border-bpf-primary-fixed-dim/20 p-4">
            <img
              className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform"
              alt="Close up of medicinal local herbs in a hand with soft sunlight hitting the textures"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgmAxO1DEcQ0WC41HLWAvYMawt2qOZf_35lAs8bvWExzs7lOPIpghxY1P5AxjEJ9fDGV5EMW0gIt2gXNQCbdkLI2L6lFTCa68Tizd74LhlJab9SDEHh_hgLxd0n-gRJ4yAquqZE1sOK9-W7cZPW7gRZZWyPjame_gyzeTzmuVyxEuLYnww3x3XypnEijbMnrlRX4JcLAw4JwxmFsP7gfLMB74IHwAyY3lHvTrkxbHZb89EVxF80qoMuqAx6NiH5Sef3RFHnrP6CpAr"
            />
          </div>
          <h3 className="text-3xl font-bold mb-4 text-bpf-primary-fixed">Health &amp; Wellness</h3>
          <p className="text-bpf-primary-fixed-dim/70 leading-relaxed mb-6">
            Promoting environmental health and local sanitation systems that prevent waterborne
            disease.
          </p>
          <span
            className="material-symbols-outlined text-4xl text-bpf-secondary-container"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            health_and_safety
          </span>
        </div>
        {/* Community Development */}
        <div className="relative group">
          <div className="mb-8 rounded-full aspect-square overflow-hidden border-2 border-bpf-primary-fixed-dim/20 p-4">
            <img
              className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform"
              alt="Sustainable brick housing project in a rural Ugandan village with flowering gardens"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyoYP_lUn2YRYa49ZHYwzySvs1DvuM1xXfujV9qDKMsHNIMv_9kIoXJ5vLhQhKeV4NkJGHdeUDnD02lkTUhOxToAlOUlhLkxv6kfHTYfq0hcc5V9pouWVNcMEknHT3vop5LhJT4cKRacOAV3JMqyIGrUzlbAI5PceT8p2J2MF99fRR9FAWW0_cpQpGlxS_GSVj3z-c0AKOfVv7_pR0qNtjuUj1xXZH3_mwK6UceZ5XvIisNqwtY__KyWZThbr-pac1cmcQ7RGMKLDN"
            />
          </div>
          <h3 className="text-3xl font-bold mb-4 text-bpf-primary-fixed">
            Community Development
          </h3>
          <p className="text-bpf-primary-fixed-dim/70 leading-relaxed mb-6">
            Creating sustainable infrastructure that respects the topography and history of the
            region.
          </p>
          <span
            className="material-symbols-outlined text-4xl text-bpf-secondary-container"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            foundation
          </span>
        </div>
      </div>
    </section>
  );
}

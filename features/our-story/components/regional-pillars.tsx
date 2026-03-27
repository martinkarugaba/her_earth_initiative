import Image from "next/image";

export function RegionalPillars() {
  return (
    <section className="py-24 md:py-32 bg-bpf-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-14 md:mb-20">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-bpf-secondary mb-4">
            Geographic Footprint
          </p>
          <h2 className="text-[clamp(2.2rem,6vw,4.2rem)] font-extrabold text-bpf-primary leading-[1.03] tracking-tight max-w-2xl">
            Regional Resilience Hubs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[240px] sm:auto-rows-[280px] md:auto-rows-[350px]">
          <article className="md:col-span-8 md:row-span-2 group relative overflow-hidden rounded-[2rem] bg-bpf-surface-container-low border border-bpf-surface-container p-6 sm:p-8 lg:p-10 flex flex-col justify-end transition-all hover:shadow-2xl">
            <div className="absolute inset-0 z-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAy5kgiLbHQRlVoS0AMdPOPVUUBnUm-ClVgf0T6H1ZgNAHrN4sZo1rXLrTQF__1-DcMG_HQjVjiEdQSAaKH2TaQ6ErSV7JYfZqh4dz9qBbdEcuMwLCJ4hFx60idDNWSl0cqKevuOfiNgLbVHlCA7X6uFLyouNCeG9XMzJgYQdnSOPBYpIMC6ws1SBwRZIZHR44pepPQwB4AjxukYHc1hz190pjEEL0a77MGYUBMAvK8IEkS5G1W5qm59uIeNoQNPSXuXwT1xfSqU6Md"
                alt="Misty mountain landscape of Kabarole district"
                className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bpf-surface via-bpf-surface/60 to-transparent" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-12 items-end">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-bpf-secondary text-bpf-on-secondary text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                    Highlands
                  </span>
                  <span className="text-bpf-secondary font-bold text-[10px] uppercase tracking-[0.14em]">
                    Kabarole District
                  </span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-bpf-primary mb-4">
                  Mountain Stewardship
                </h3>
                <p className="text-bpf-on-surface-variant max-w-md">
                  Stabilizing the Rwenzori foothills through indigenous reforestation.
                  Headquartered in Fort Portal Tourism City, we target soil erosion and landslide
                  prevention.
                </p>
              </div>

              <div className="w-full md:w-auto grid grid-cols-2 gap-4">
                <div className="bg-white/80 backdrop-blur p-4 sm:p-6 rounded-2xl border border-bpf-secondary/10">
                  <div className="text-2xl sm:text-3xl font-bold text-bpf-primary">5k+</div>
                  <p className="text-[10px] uppercase font-bold text-bpf-secondary">Trees Planted</p>
                </div>
                <div className="bg-white/80 backdrop-blur p-4 sm:p-6 rounded-2xl border border-bpf-secondary/10">
                  <div className="text-2xl sm:text-3xl font-bold text-bpf-primary">60%</div>
                  <p className="text-[10px] uppercase font-bold text-bpf-secondary">Youth Impact</p>
                </div>
              </div>
            </div>
          </article>

          <article className="md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-[2rem] bg-bpf-secondary p-6 sm:p-8 flex flex-col justify-between transition-all hover:shadow-2xl">
            <div className="absolute inset-0 z-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD65pRQnTEQHTXJFWOaL9FbWVTLC-yYiSD1mGLXhznDOk0NuPkignbdH8SVc7CRWjsTpElugNhoxYLd98yllwNakYqNz_iEdOyVA_rsl6o7imyQ6Oc0TV138sewwzmmwi271vR91KbrC6oIUU4336AcHTXzpw9q4oiZZUICcJINEJQ36IymrA3Wc3IkQIB1fx11b2EX7CYuKnlSniXE02msWJaUHw87RjtAVffD1A52xUjEXcofa4pVzEZnKT2PRNYD1MDJpwAeSOaV"
                alt="Savannah landscape of Ntoroko"
                className="w-full h-full object-cover opacity-20"
              />
            </div>

            <div className="relative z-10">
              <h4 className="text-bpf-secondary-fixed font-bold text-xs uppercase tracking-[0.2em] mb-2">
                Ntoroko
              </h4>
              <h3 className="text-2xl font-bold text-white mb-4">Dryland Resilience</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Promoting climate-resilient practices through sustainable land use education.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-4">
              <div className="text-white font-bold">85% Water Security</div>
              <span className="material-symbols-outlined text-bpf-secondary-fixed">wb_sunny</span>
            </div>
          </article>

          <article className="md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-[2rem] bg-bpf-primary p-6 sm:p-8 flex flex-col justify-between transition-all hover:shadow-2xl">
            <div className="absolute inset-0 z-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuADzLQyAe0VTbdiBE4c_tP9NyxAY9q7LE_Y67Pcy2oJWxv_FTpUxmgkH4luX24yBDWUIPLKSedxbKaXy2h6fr2JgEQuSKAPBni-9MhuVwfLGUlGWUYSYNFnlqcWofWdcfOHbHIKPhnd5RS6voocxFdeuCKhdQz5wIY_cwo2GrKsUpZCrIvTlf1BbxgmfzJw4_Mg2gB7Qn1pPig0WkxcV5UixuwEom-uLFVFXdSHwF74gmyviuOLcYw7ZqIfnP3j89lUW0v8OXgNq_qd"
                alt="Tea plantations of Kyenjojo"
                className="w-full h-full object-cover opacity-30"
              />
            </div>

            <div className="relative z-10">
              <h4 className="text-bpf-secondary-fixed font-bold text-xs uppercase tracking-[0.2em] mb-2">
                Kyenjojo
              </h4>
              <h3 className="text-2xl font-bold text-white mb-4">Watershed Focus</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Eco-friendly livelihoods and agroforestry for women-led cooperatives.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between mt-auto bg-white/10 p-3 rounded-xl border border-white/10">
              <span className="text-[10px] text-white/90 font-medium">Biodiversity advocate</span>
              <span className="material-symbols-outlined text-bpf-secondary-fixed text-sm">
                water_drop
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

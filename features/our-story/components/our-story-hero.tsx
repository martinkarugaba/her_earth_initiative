import Image from "next/image";
import Link from "next/link";

export function OurStoryHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 z-10">
          <span className="inline-flex items-center rounded-full bg-bpf-secondary-container text-bpf-on-secondary-container px-4 py-1 text-[10px] font-bold tracking-[0.16em] uppercase mb-6">
            Established 2020
          </span>

          <h1 className="text-[clamp(3rem,9vw,5.25rem)] font-extrabold tracking-tight leading-[1.02] text-bpf-primary">
            Rooted in
            <br />
            Community,
            <br />
            <span className="text-bpf-secondary">Growing for the Future</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg text-bpf-on-surface-variant leading-relaxed">
            From our 2020 origins to our 2024 registration, we have stood as a
            pillar of resilience in Western Uganda, protecting natural resources
            while building a foundation for women-led climate action.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-bpf-primary text-bpf-on-primary px-8 py-4 rounded-full font-bold transition-all hover:opacity-90"
            >
              Partner With Us
              <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>

            <div className="flex items-center">
              <div className="flex -space-x-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-4 border-bpf-surface">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPQfg4KMfwHBbB4WLJ8NKmNV0r44iAb_RYXG3QNq8qVUAiWUh0kev6DhH4HlwBhZ39_CHjM40xAZX9nz3KUCd5YJO4AzDVNslKTgOAJEKJANLlVgC18_RXHVKcAdaE4-8EavY_x8MGq1z6x_bJHFFTWAH8b9XSDLdv5_yQ7KmFw2zMeYr_q-chgbWVPE2VpGqVIcq-7oUKLNgcSTN2Qx0pZLQXimy9AhwjOYukNmvN8D2YHy9vrD6TMuEhbnPfcWXkvBhDA6OJEwYX"
                    alt="Portrait of Ugandan women leader smiling in a community garden"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-12 h-12 rounded-full overflow-hidden border-4 border-bpf-surface">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBudDWGQPHJnVVmmKqcTl7GeGRKS33MjspQJ2RsL-xLVPi1iZCcxDGJeg1tF2M2ZJLOnxYeX_j9ywu8kq8QcqUlowGdTmFLRGLowK9RPATo0kn8S2izNJfW6mpVkUYmjqAtdXyrVChaDa2oYk06LeLOe_Wk08IUzUWJGXExmlvrZFur74IbMI8eb4dOdyQmagk4m5QW_63A1OfVDa0dMOaZ70GzO7eD2L0hNP2-6OXPAzy2PfoqKr6O2P_9GqHewThr_8v0gMH2bV-m"
                    alt="Portrait of a youth climate volunteer in Western Uganda"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-12 h-12 rounded-full border-4 border-bpf-surface bg-bpf-secondary text-white text-[10px] font-bold flex items-center justify-center">
                  +70%
                </div>
              </div>
              <span className="ml-6 text-sm font-semibold text-bpf-secondary">
                Women-Led Leadership
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="w-full max-w-155 lg:ml-auto aspect-4/5 rounded-t-[9999px] rounded-b-none overflow-hidden editorial-shadow bg-bpf-primary-container">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5gn8LS5xIalZZpm9IpLUckPf7YtfDTK1xduZ7RPqm8K7XbZNxdttRiht2yqBLbWYR8TdS4HBdabhqfWFuUmTbiUBCIUO5PJ8KNab13FwAasnCNV7TLa_SO3M1bv0L5L_d0jOrcU3Ebi8YS_3S3j-hNiTe-Pv9sM0lIqejGh1UKDbFYTiMrLG3w9aHTPdkUaYsEoPAZxS9DACVm-TWVhqTktSmMXBso0Jjo6_9c_Pkd3BkYudVolzzDynqu_oVVNNs3M8_COp39wl9"
              alt="Three Ugandan women climate leaders standing together outdoors"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -bottom-8 -left-8 glass-sand p-6 sm:p-8 rounded-2xl border border-white/30 editorial-shadow max-w-60">
            <p className="text-[2rem] font-extrabold leading-none text-bpf-tertiary-container">
              12k+
            </p>
            <p className="mt-2 text-xs font-bold text-bpf-on-surface leading-tight">
              Native Saplings Planted Across Western Uganda
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

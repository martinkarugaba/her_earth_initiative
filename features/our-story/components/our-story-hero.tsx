import Image from "next/image";
import Link from "next/link";

export function OurStoryHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 z-10">
          <span className="inline-flex items-center rounded-full bg-bpf-secondary-container text-bpf-on-secondary-container px-4 py-1 text-[10px] font-bold tracking-[0.16em] uppercase mb-6">
            Registered 2024
          </span>

          <h1 className="text-[clamp(3rem,9vw,5.25rem)] font-extrabold tracking-tight leading-[1.02] text-bpf-primary">
            Rooted in
            <br />
            Community,
            <br />
            <span className="text-bpf-secondary">Growing for the Future</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg text-bpf-on-surface-variant leading-relaxed">
            Established in 2023 and registered in 2024, BPF empowers women and young girls to lead climate change mitigation and adaptation across Western Uganda&apos;s Rwenzori region.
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
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-4 border-bpf-surface">
                  <Image
                    src="/images/womenintraining.jpeg"
                    alt="Community leader"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-4 border-bpf-surface">
                  <Image
                    src="/images/womenintraining2.jpeg"
                    alt="Youth volunteer"
                    fill
                    className="object-cover"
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
          <div className="relative w-full max-w-155 lg:ml-auto aspect-4/5 rounded-t-[9999px] rounded-b-none overflow-hidden editorial-shadow bg-bpf-primary-container">
            <Image
              src="/images/women-farming.jpeg"
              alt="Women farmers working together in a field in Western Uganda, leading climate-smart agricultural practices"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="absolute -bottom-8 -left-8 glass-sand p-6 sm:p-8 rounded-2xl border border-white/30 editorial-shadow max-w-60">
            <p className="text-[2rem] font-extrabold leading-none text-bpf-tertiary-container">
              500+
            </p>
            <p className="mt-2 text-xs font-bold text-bpf-on-surface leading-tight">
              Seedlings Distributed Across Western Uganda
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

export function RcContactHero() {
  return (
    <section className="relative px-8 md:px-20 py-12 md:py-32 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="z-10">
          <span className="tracking-[0.2em] text-bpf-secondary font-bold uppercase mb-6 block text-xs">
            Direct Connection
          </span>
          <h1 className="text-6xl md:text-8xl font-black text-bpf-primary leading-[0.9] tracking-tighter mb-8">
            Get in <br />
            Touch
          </h1>
          <p className="text-bpf-on-surface-variant max-w-md leading-relaxed text-lg">
            Connecting our global partners with local resilience. Our community leaders in Western Uganda are ready to share the soil&apos;s story.
          </p>
          <div className="mt-12 flex flex-wrap gap-4">
            <div className="flex items-center gap-3 bg-bpf-surface-container-high px-6 py-4 rounded-full">
              <span className="material-symbols-outlined text-bpf-secondary">mail</span>
              <span className="font-semibold text-bpf-primary">blessedpillarsfoundation@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 bg-bpf-surface-container-high px-6 py-4 rounded-full">
              <span className="material-symbols-outlined text-bpf-secondary">call</span>
              <span className="font-semibold text-bpf-primary">0781117129 / 0781114091</span>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center items-end h-125 md:h-175">
          <div className="absolute bottom-0 right-0 w-3/4 h-5/6 rounded-t-500 arched-mask overflow-hidden bg-bpf-primary-container z-0 shadow-2xl">
            <Image
              src="/images/womeninfloricultew.jpeg"
              alt="Dignified portrait of a Ugandan woman leader"
              fill
              className="w-full h-full object-cover mix-blend-luminosity opacity-60"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
          <div className="absolute bottom-12 left-0 w-3/5 h-2/3 rounded-t-500 arched-mask overflow-hidden border-12 border-bpf-surface z-10 shadow-2xl">
            <Image
              src="/images/woman-weeding-onions.jpg"
              alt="Close up of hands working with soil and seedlings"
              fill
              className="w-full h-full object-cover"
              sizes="(max-width: 1024px) 100vw, 35vw"
            />
          </div>
          <div className="absolute top-0 right-12 w-24 h-24 rounded-full bg-bpf-tertiary-container flex items-center justify-center text-bpf-on-tertiary animate-pulse z-20">
            <span className="material-symbols-outlined text-4xl">eco</span>
          </div>
        </div>
      </div>
    </section>
  );
}

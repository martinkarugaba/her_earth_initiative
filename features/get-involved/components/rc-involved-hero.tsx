import Image from "next/image";

export function RcInvolvedHero() {
  return (
    <section className="relative min-h-217.5 flex items-center px-8 md:px-16 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full">
        <div className="z-10">
          <span className="inline-block px-4 py-1.5 bg-bpf-secondary-container text-bpf-on-secondary-container rounded-full text-xs font-bold tracking-widest uppercase mb-6">
            Join the Movement
          </span>
          <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-bpf-primary tracking-tighter leading-[0.9] mb-8">
            Weave Your <span className="text-bpf-secondary italic">Story</span> With Ours
          </h1>
          <p className="text-xl text-bpf-on-surface-variant leading-relaxed mb-10 max-w-xl">
            Empowering women and youth as primary architects of climate resilience across Western Uganda. Your hands can help us grow the canopy of tomorrow.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="bg-bpf-primary text-bpf-on-primary px-10 py-4 rounded-full font-bold text-lg hover:scale-95 transition-transform"
            >
              Partner with us
            </button>
            <button
              type="button"
              className="bg-bpf-surface-container-high text-bpf-on-surface px-10 py-4 rounded-full font-bold text-lg hover:bg-bpf-surface-container-highest transition-colors"
            >
              Learn how
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-t-500 arched-mask w-full aspect-4/5 bg-bpf-surface-container-low overflow-hidden shadow-2xl relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqTQPGx9XOXmj9Z7sNtmid97mGVQvS-kfs-jD90kc5WGqLAnBNgkrewEQoWWJ6jpKp6X_t6zAP0d_Pp6WS8G2hadDIKko5nvRkpK_xHl6zX0RhNLc_Szcksy_egAa5atnc98AMpJHKMdL_ZIWI4tYUn0wtv0KO_e5Z3vs5U030im7XYrdtx9cMk3oc3LUji7PElw3e5qcz3DLBLClzueLdL4gF7Sz_2U0t4w1HXHyWYuQrJUSLOvD3v8ldq4BlOU9sPAIGKgAwgfID"
              alt="Young Ugandan woman leader smiling while planting a native tree sapling"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-bpf-tertiary-container rounded-500 pill-mask flex items-center justify-center p-6 text-center text-bpf-tertiary-fixed font-bold leading-tight transform -rotate-12">
            850+ Hectares Restored
          </div>
        </div>
      </div>
    </section>
  );
}

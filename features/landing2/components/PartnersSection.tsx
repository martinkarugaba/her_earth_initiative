export function PartnersSection() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-8">
      <div className="text-center mb-16">
        <span className="label-md text-secondary font-bold tracking-widest uppercase">COLLABORATION</span>
        <h2 className="text-3xl md:text-4xl font-extrabold font-headline mt-4">Our Woven Network of Partners</h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
        <div className="bg-surface-container px-10 py-6 rounded-full flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
          <span className="material-symbols-outlined text-primary text-3xl">eco</span>
          <span className="font-bold text-primary font-headline tracking-tight">GreenSeed</span>
        </div>
        <div className="bg-primary-fixed px-10 py-6 rounded-full flex items-center gap-3 hover:scale-105 transition-all duration-300 editorial-shadow">
          <span className="material-symbols-outlined text-on-primary-fixed text-3xl">public</span>
          <span className="font-bold text-on-primary-fixed font-headline tracking-tight">GlobalReach</span>
        </div>
        <div className="bg-surface-container px-10 py-6 rounded-full flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
          <span className="material-symbols-outlined text-tertiary text-3xl">handshake</span>
          <span className="font-bold text-tertiary font-headline tracking-tight">UnityForce</span>
        </div>
        <div className="bg-secondary-fixed px-10 py-6 rounded-full flex items-center gap-3 hover:scale-105 transition-all duration-300 editorial-shadow">
          <span className="material-symbols-outlined text-on-secondary-fixed text-3xl">diversity_2</span>
          <span className="font-bold text-on-secondary-fixed font-headline tracking-tight">CivicPulse</span>
        </div>
        <div className="bg-surface-container px-10 py-6 rounded-full flex items-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
          <span className="material-symbols-outlined text-primary text-3xl">groups</span>
          <span className="font-bold text-primary font-headline tracking-tight">KindredCollab</span>
        </div>
        <div className="bg-tertiary-fixed px-10 py-6 rounded-full flex items-center gap-3 hover:scale-105 transition-all duration-300 editorial-shadow">
          <span className="material-symbols-outlined text-on-tertiary-fixed text-3xl">volunteer_activism</span>
          <span className="font-bold text-on-tertiary-fixed font-headline tracking-tight">HeartLink</span>
        </div>
      </div>
    </section>
  );
}

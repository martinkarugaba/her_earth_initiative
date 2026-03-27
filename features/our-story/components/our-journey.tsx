export function OurJourney() {
  return (
    <section className="bg-bpf-surface-container-low py-24 rounded-[3rem] lg:rounded-[6rem] mx-4 lg:mx-8 mb-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Image */}
          <div className="order-2 lg:order-1">
            <div className="leaf-card w-full aspect-square bg-bpf-surface-container-highest editorial-shadow overflow-hidden relative">
              <img
                className="w-full h-full object-cover"
                alt="Diverse hands holding soil with a sprout"
                src="/images/womenatpigsty.jpeg"
              />
            </div>
          </div>

          {/* Right Column: Text & Stats */}
          <div className="order-1 lg:order-2">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-8 text-bpf-on-surface">
              The <span className="italic">Journey</span> so far
            </h2>
            <div className="space-y-6 font-body text-bpf-on-surface-variant leading-relaxed text-lg">
              <p>
                Founded in 2020 and officially registered in 2021, Blessed Pillars
                Foundation emerged with a commitment to spreading hope and kindness 
                after the COVID-19 pandemic. We recognized that true resilience begins 
                by uplifting youth, women, and children in communities deprived of 
                social and economic services.
              </p>
              <p>
                Operating across the Fort Portal, Kabarole, Kyenjojo, and Bunyangabu districts, 
                we work tirelessly to create opportunities for growth, development, 
                and transformation. Through education, health initiatives, and 
                climate resilience programs, we strive to be guiding pillars for 
                those facing adversity.
              </p>
              
              {/* Stats Grid */}
              <div className="flex gap-4 pt-4">
                <div className="p-6 bg-bpf-surface-container-lowest rounded-2xl editorial-shadow">
                  <span className="block text-3xl font-black text-bpf-primary mb-1">
                    60%
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-bpf-outline">
                    Girls & Women Focused
                  </span>
                </div>
                <div className="p-6 bg-bpf-surface-container-lowest rounded-2xl editorial-shadow">
                  <span className="block text-3xl font-black text-bpf-secondary mb-1">
                    4
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-bpf-outline">
                    Operating Districts
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

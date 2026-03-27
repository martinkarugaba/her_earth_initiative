export function PillarsSection() {
  return (
    <section className="bg-surface-container-low py-24 rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <span className="label-md text-primary font-bold tracking-widest uppercase">OUR CORE VALUES</span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-headline mt-4">The Foundational Pillars</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div className="group relative pt-12">
            <div className="absolute top-0 left-6 w-16 h-16 leaf-shape-tr-bl bg-primary-container z-10 flex items-center justify-center editorial-shadow">
              <span className="material-symbols-outlined text-on-primary-container text-3xl">favorite</span>
            </div>
            <div className="bg-surface-container-lowest p-8 pt-12 rounded-lg editorial-shadow transition-transform duration-500 group-hover:-translate-y-2 h-full">
              <h3 className="text-xl font-bold font-headline mb-4">Compassion</h3>
              <p className="text-on-surface-variant leading-relaxed">
                We approach our work with empathy, kindness, and a deep commitment to alleviating suffering and improving lives.
              </p>
            </div>
          </div>

          <div className="group relative pt-12">
            <div className="absolute top-0 left-6 w-16 h-16 leaf-shape-tl-br bg-secondary z-10 flex items-center justify-center editorial-shadow">
              <span className="material-symbols-outlined text-white text-3xl">bolt</span>
            </div>
            <div className="bg-surface-container-lowest p-8 pt-12 rounded-lg editorial-shadow transition-transform duration-500 group-hover:-translate-y-2 h-full">
              <h3 className="text-xl font-bold font-headline mb-4">Empowerment</h3>
              <p className="text-on-surface-variant leading-relaxed">
                We believe in empowering youth, women, and girls, equipping them with the social, economic, and financial support needed to achieve self-sufficiency.
              </p>
            </div>
          </div>

          <div className="group relative pt-12">
            <div className="absolute top-0 left-6 w-16 h-16 leaf-shape-tr-bl bg-primary z-10 flex items-center justify-center editorial-shadow">
              <span className="material-symbols-outlined text-on-primary text-3xl">verified_user</span>
            </div>
            <div className="bg-surface-container-lowest p-8 pt-12 rounded-lg editorial-shadow transition-transform duration-500 group-hover:-translate-y-2 h-full">
              <h3 className="text-xl font-bold font-headline mb-4">Integrity</h3>
              <p className="text-on-surface-variant leading-relaxed">
                We uphold the highest standards of integrity, transparency, and accountability in all our operations and interactions.
              </p>
            </div>
          </div>

          <div className="group relative pt-12">
            <div className="absolute top-0 left-6 w-16 h-16 leaf-shape-tl-br bg-tertiary-container z-10 flex items-center justify-center editorial-shadow">
              <span className="material-symbols-outlined text-on-tertiary-container text-3xl">handshake</span>
            </div>
            <div className="bg-surface-container-lowest p-8 pt-12 rounded-lg editorial-shadow transition-transform duration-500 group-hover:-translate-y-2 h-full">
              <h3 className="text-xl font-bold font-headline mb-4">Collaboration</h3>
              <p className="text-on-surface-variant leading-relaxed">
                We recognize the power of partnership in driving positive change, and we actively seek to work with like-minded organizations and individuals.
              </p>
            </div>
          </div>

          <div className="group relative pt-12">
            <div className="absolute top-0 left-6 w-16 h-16 leaf-shape-tr-bl bg-primary-fixed-dim z-10 flex items-center justify-center editorial-shadow">
              <span className="material-symbols-outlined text-on-primary-fixed text-3xl">diversity_3</span>
            </div>
            <div className="bg-surface-container-lowest p-8 pt-12 rounded-lg editorial-shadow transition-transform duration-500 group-hover:-translate-y-2 h-full">
              <h3 className="text-xl font-bold font-headline mb-4">Inclusivity</h3>
              <p className="text-on-surface-variant leading-relaxed">
                We embrace diversity and inclusivity, respecting the unique strengths, experiences, and perspectives of all communities we serve.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

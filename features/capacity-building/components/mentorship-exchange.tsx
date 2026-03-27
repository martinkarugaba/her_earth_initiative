import Image from "next/image";

export function MentorshipExchange() {
  return (
    <section className="bg-bpf-surface py-32 px-8 text-bpf-on-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="font-label text-[11px] font-bold uppercase tracking-[0.4em] text-bpf-secondary mb-4">
            Intergenerational Flow
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter font-headline">
            Mentorship &amp; <span className="text-bpf-primary italic">Wisdom Exchange</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Featured Mentor Form */}
          <div className="lg:col-span-8 bg-bpf-surface-container-lowest rounded-xl p-10 flex flex-col md:flex-row gap-10 items-center border border-white relative overflow-hidden group shadow-lg">
            <div className="absolute top-0 right-0 w-64 h-64 bg-bpf-secondary/5 organic-blob -rotate-12 translate-x-20 -translate-y-20 group-hover:scale-110 transition-transform duration-700 pointer-events-none" />

            <div className="w-48 h-48 rounded-full overflow-hidden flex-shrink-0 z-10 shadow-md">
              <img
                alt="Female mentor"
                className="w-full h-full object-cover"
                src="/images/womeninsidetraining.jpeg"
              />
            </div>
            
            <div className="z-10">
              <span className="inline-block px-3 py-1 bg-bpf-secondary-fixed text-bpf-on-secondary-fixed text-[10px] font-bold rounded-full mb-4 uppercase tracking-widest">
                Master Arborist
              </span>
              <h3 className="text-2xl font-bold mb-3 font-headline">
                The Elder-Youth Bridge
              </h3>
              <p className="text-bpf-on-surface-variant leading-relaxed mb-6">
                &quot;Wisdom is not a static object to be inherited; it is a living
                dialogue. We match seasoned community elders with emerging youth
                leaders to ensure that technical progress is always rooted in
                ancestral stability.&quot;
              </p>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-bpf-primary">
                  forum
                </span>
                <span className="font-bold text-sm">
                  2,500+ Exchange Hours Monthly
                </span>
              </div>
            </div>
          </div>

          {/* Exchange Formats */}
          <div className="lg:col-span-4 grid grid-rows-2 gap-8">
            <div className="bg-bpf-primary p-8 rounded-xl text-white shadow-xl flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
              <span
                className="material-symbols-outlined mb-4 text-bpf-primary-fixed text-3xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                groups
              </span>
              <h4 className="font-bold text-lg mb-2 font-headline">
                Circle Dialogue
              </h4>
              <p className="text-sm opacity-90 leading-relaxed">
                Weekly open-mic sessions for peer-to-peer knowledge sharing and
                collective problem solving.
              </p>
            </div>

            <div className="bg-bpf-surface-container-lowest p-8 rounded-xl border-l-4 border-bpf-primary shadow-sm flex flex-col justify-center">
              <span className="material-symbols-outlined mb-4 text-bpf-primary text-3xl">
                psychology
              </span>
              <h4 className="font-bold text-lg mb-2 font-headline">
                Shadowing Program
              </h4>
              <p className="text-sm text-bpf-on-surface-variant leading-relaxed">
                Immersive 3-month field placements with project directors in
                ongoing community rewilding sites.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

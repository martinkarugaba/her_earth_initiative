import Image from "next/image";

export function PathsToCollaboration() {
  return (
    <section className="py-32 px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="mb-20 text-center">
        <span className="font-label text-xs font-bold uppercase tracking-[0.3em] text-bpf-secondary mb-4 block">
          Engagement Framework
        </span>
        <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-bpf-on-surface">
          Paths to <span className="italic text-bpf-primary">Collaboration</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Path 1: Strategic Philanthropy */}
        <div className="md:col-span-7 bg-bpf-surface-container-low p-12 rounded-[3rem] relative flex flex-col md:flex-row gap-8 items-center group hover:bg-bpf-surface-container transition-colors duration-500 text-bpf-on-surface">
          <div className="flex-1">
            <h3 className="text-3xl font-extrabold mb-6 font-headline">
              Strategic <br />
              <span className="text-bpf-primary">Philanthropy</span>
            </h3>
            <p className="text-bpf-on-surface-variant mb-8 leading-relaxed">
              Design legacy-grade impact. We work with institutional partners to
              scale ecological restoration through direct capital deployment and
              structural grants.
            </p>
            <button className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest group-hover:text-bpf-primary transition-colors text-bpf-on-surface">
              Institutional Granting{" "}
              <span className="material-symbols-outlined text-sm">
                north_east
              </span>
            </button>
          </div>
          <div className="w-full md:w-56 aspect-[3/4] bg-bpf-surface-variant overflow-hidden mask-arch-top editorial-shadow">
            <img
              alt="Wealth management for impact"
              className="w-full h-full object-cover"
              src="/images/womeninfloricultew.jpeg"
            />
          </div>
        </div>

        {/* Path 2: Community Wisdom Exchange */}
        <div className="md:col-span-5 bg-bpf-surface-container-lowest p-10 rounded-[3rem] border border-bpf-surface-variant flex flex-col gap-8 group hover:bg-bpf-surface-container-low transition-colors duration-500 text-bpf-on-surface">
          <div className="w-full h-48 bg-bpf-surface-variant overflow-hidden mask-arch-top">
            <img
              alt="Mentorship"
              className="w-full h-full object-cover"
              src="/images/womeninsidetraining.jpeg"
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 font-headline">
              Wisdom <span className="italic text-bpf-secondary">Exchange</span>
            </h3>
            <p className="text-bpf-on-surface-variant mb-6 text-sm leading-relaxed">
              Mentor the next generation or share specialized ecological tech
              expertise. Knowledge is our most renewable resource.
            </p>
            <button className="font-bold text-xs uppercase tracking-widest text-bpf-secondary group-hover:underline">
              Become a Mentor
            </button>
          </div>
        </div>

        {/* Path 3: Rooted Volunteering */}
        <div className="md:col-span-12 bg-bpf-surface-container-low p-12 rounded-[3rem] flex flex-col md:flex-row-reverse gap-12 items-center group hover:bg-bpf-surface-container transition-colors duration-500 text-bpf-on-surface">
          <div className="flex-1">
            <span className="text-bpf-primary font-bold text-[10px] uppercase tracking-widest mb-4 block">
              Local Action
            </span>
            <h3 className="text-3xl font-extrabold mb-6 font-headline">
              Rooted <span className="italic">Volunteering</span>
            </h3>
            <p className="text-bpf-on-surface-variant mb-8 leading-relaxed max-w-lg">
              Get your hands in the earth. Join our quarterly stewardship days
              to help maintain the urban arches and community gardens that
              breathe life into our cities.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 rounded-full bg-bpf-primary text-white font-bold text-xs tracking-widest uppercase shadow-md active:scale-95 transition-transform duration-200">
                Join Next Event
              </button>
              <button className="px-8 py-3 rounded-full border border-bpf-primary text-bpf-primary font-bold text-xs tracking-widest uppercase active:scale-95 transition-transform duration-200 hover:bg-bpf-primary hover:text-white">
                Browse Locations
              </button>
            </div>
          </div>
          <div className="w-full md:w-2/5 aspect-video bg-bpf-surface-variant overflow-hidden rounded-2xl editorial-shadow">
            <img
              alt="Volunteers working"
              className="w-full h-full object-cover text-bpf-on-surface"
              src="/images/womenintraining.jpeg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

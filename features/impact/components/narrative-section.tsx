export function NarrativeSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 mb-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Large Narrative Card */}
        <div className="lg:col-span-8 bg-bpf-surface-container-lowest rounded-[3rem] p-12 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="relative z-10">
            <h2 className="font-headline text-4xl font-bold mb-6 max-w-lg">
              Nurturing communities through{" "}
              <span className="text-bpf-secondary italic">holistic</span>{" "}
              support.
            </h2>
            <p className="text-bpf-on-surface-variant text-lg max-w-xl mb-8">
              We don&apos;t just provide resources; we cultivate environments
              where potential can flourish. Our approach integrates economic
              stability with environmental stewardship and social cohesion.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-bpf-primary-fixed text-bpf-on-primary-fixed px-4 py-2 rounded-full text-sm font-bold">
                Community Resilience
              </span>
              <span className="bg-bpf-tertiary-fixed text-bpf-on-tertiary-fixed px-4 py-2 rounded-full text-sm font-bold">
                Ecological Restoration
              </span>
              <span className="bg-bpf-secondary-fixed text-bpf-on-secondary-fixed px-4 py-2 rounded-full text-sm font-bold">
                Empowerment
              </span>
            </div>
          </div>
          {/* Overlapping organic image */}
          <div className="absolute -bottom-10 -right-10 w-80 h-80 leaf-shape-1 overflow-hidden opacity-20 lg:opacity-100">
            <img
              alt="Close up of diverse hands planting a small sapling in dark soil"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw-zYXS7TiqseOHcXRP9l5ZJSNy6pbUAvQqvqHdbsuPVpLS5nD8Hp7ROE0DOFM5oH3-jn-Oh8I1L2crE9xNtC6L8ohsUc8c49uzZEBIPuK72guIebf6DmHySTZslsc8Qfc3TCLZJADhsu0UdROjQJI3ypyCI8gF-T-rrDustc0T4wDOojcKN00hen6jsgpDVX-c2zCfqhjwYXYCtYanlnkPPw_t0HXFSjq3i4_RAbO0cnyZmdKEO6Ca_tSZpPdgCKptwzTRr09wlfo"
            />
          </div>
        </div>

        {/* Sidebar Cards */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          {/* Testimonial Card */}
          <div className="bg-bpf-primary p-10 rounded-[3rem] text-bpf-on-primary flex flex-col justify-center grow">
            <span className="material-symbols-outlined text-4xl mb-6">
              format_quote
            </span>
            <p className="text-xl font-medium italic mb-6 leading-relaxed">
              &ldquo;Blessed Pillars didn&apos;t just give us a solution; they
              gave us the tools to build our own future.&rdquo;
            </p>
            <div className="font-bold">— Elena, Community Leader</div>
          </div>

          {/* Join Movement Card */}
          <div className="bg-bpf-secondary p-10 rounded-[3rem] text-bpf-on-secondary flex flex-col justify-center">
            <h4 className="text-2xl font-bold mb-2">Join the Movement</h4>
            <p className="mb-6 opacity-90">
              Help us reach 20k lives by the end of 2024.
            </p>
            <button className="bg-bpf-surface-container-lowest text-bpf-secondary px-6 py-3 rounded-full font-bold w-fit">
              Volunteer Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

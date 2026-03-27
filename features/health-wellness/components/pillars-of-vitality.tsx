export function PillarsOfVitality() {
  return (
    <section className="bg-bpf-surface-container-low py-32 px-8 lg:px-24 relative overflow-hidden no-line-section">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-bpf-secondary">Our Methodology</span>
            <h2 className="text-4xl md:text-6xl font-headline font-extrabold text-bpf-on-background mt-4">The Pillars of <span className="italic text-bpf-primary">Vitality</span></h2>
          </div>
          <p className="text-bpf-on-surface-variant text-lg mt-6 md:mt-0 md:max-w-xs font-body">A holistic approach to weaving healthcare back into the community fabric.</p>
        </div>
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Health Services */}
          <div className="lg:col-span-6 relative z-10 group">
            <div className="arch-mask overflow-hidden bg-white shadow-2xl hover:shadow-bpf-primary/10 transition-shadow duration-500">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img alt="African medical professional examining community member" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQveJaoUdnrGydF2e41eHFna_PqlYRdK0zVnmTYXXr6wqJDR8MjXXGTdEjpZ2MNUOyyOazgS_w1MSWCJINKu2DdPFCos8_5iFbAYs1hTGXaDE46P6stis0mshAP7BhPETsQFpwLNVul7hAe8yA96uh886C4HVGkSVDj8FBiAqsy0H4L-aEBDtnacSyXW1r0MYgD-6LNeAjL9SqmRwxjceVegAWKS9SDmc4X7FTdgNpUsVEICqZHWHPxqJW6GXKG8RBJl8IMd_Az4lQ"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-12 left-10 right-10 text-white">
                  <div className="w-14 h-14 rounded-full bg-bpf-primary flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-white text-3xl">medical_services</span>
                  </div>
                  <h3 className="text-3xl font-headline font-bold mb-4">Health Services</h3>
                  <p className="text-white/80 leading-relaxed mb-6 font-body">Direct partnerships with specialized clinics ensure professional medical care is accessible to all.</p>
                  <div className="flex gap-4">
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider font-label">Clinical</span>
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider font-label">Community Outreach</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Wellness Programs & Resource Access */}
          <div className="lg:col-span-6 lg:mt-32 space-y-12">
            <div className="bg-bpf-secondary-container/20 p-8 rounded-[4rem] flex flex-col md:flex-row gap-8 items-center relative overflow-hidden group">
              <div className="absolute -right-12 -top-12 w-32 h-32 organic-blob bg-bpf-secondary/10"></div>
              <div className="w-48 h-48 shrink-0 pill-mask overflow-hidden border-8 border-white/50 shadow-xl z-10">
                <img alt="Wellness workshop session" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqOtWoXufQlD4rz4pJOvAEsgl-HcHONwxIJAbPmSmqVecQ4QoBZ6X9EcvOV5SAGn4E2i1VQFy1WuxTXw3ZfKxw2h0IxCAyXDO8NiNvK5ggq8uMLE98jZET-9rTHV-q3Ztfz_F6Di8RW_BSp4T8LKhvtDO3F3BONQjI-ZuW-pDFLnFMn4Ufwd1Kp2ONAHXgsB2f8l6H3ZgfzNDP0aG-nTyijV26W5aEdLDEa0wYSqk9bq6NuIND5yeKcaGFzJ5Zl0LzUBoKB9WQumem"/>
              </div>
              <div className="z-10">
                <h3 className="text-2xl font-headline font-bold mb-3 text-bpf-on-surface">Wellness Programs</h3>
                <p className="text-bpf-on-surface-variant mb-6 text-sm leading-relaxed font-body">Foster mental and physical harmony through workshops and awareness initiatives.</p>
                <button className="flex items-center gap-2 text-bpf-secondary font-bold text-sm uppercase tracking-widest hover:gap-4 transition-all">
                  View Workshops <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
              </div>
            </div>
            <div className="leaf-shape bg-bpf-primary-container p-12 text-bpf-on-primary-container relative shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <span className="material-symbols-outlined text-5xl opacity-30 mb-6 block">inventory_2</span>
              <h3 className="text-2xl font-headline font-bold mb-4">Resource Access</h3>
              <p className="text-bpf-on-primary-container/80 leading-relaxed text-lg mb-8 font-body">
                Connecting families with essential resources, from clean water to nutritional supplements.
              </p>
              <div className="flex -space-x-3 overflow-hidden">
                <div className="inline-block h-10 w-10 rounded-full ring-2 ring-bpf-primary-container bg-bpf-surface-container"></div>
                <div className="inline-block h-10 w-10 rounded-full ring-2 ring-bpf-primary-container bg-bpf-surface-container-high"></div>
                <div className="inline-block h-10 w-10 rounded-full ring-2 ring-bpf-primary-container bg-bpf-surface-container-highest"></div>
                <div className="flex items-center justify-center h-10 w-10 rounded-full ring-2 ring-bpf-primary-container bg-white text-bpf-primary font-bold text-[10px]">+5k</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

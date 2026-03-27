import Image from "next/image";

export function EmpowermentTestimonials() {
  return (
    <section className="bg-bpf-surface-container-low py-32 px-8 overflow-hidden relative text-bpf-on-surface">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          {/* Asymmetrical Layout: Large Arched Portrait */}
          <div className="lg:col-span-5">
            <div className="arch-frame w-full aspect-[4/5] bg-bpf-surface-container overflow-hidden shadow-2xl relative group">
              <img
                alt="Amina K., Program Graduate portrait"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
                src="https://images.unsplash.com/photo-1531123897727-8f129e1bf32c?q=80&w=800&auto=format&fit=crop"
              />
              <div className="absolute inset-0 bg-bpf-primary/5 mix-blend-multiply" />
            </div>
          </div>

          {/* Testimonial Content */}
          <div className="lg:col-span-7 space-y-12 relative">
            <div className="absolute -top-12 -left-8 text-bpf-primary/10">
              <span
                className="material-symbols-outlined text-9xl leading-none select-none"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                format_quote
              </span>
            </div>
            <div className="relative z-10">
              <p className="font-label text-[11px] font-bold uppercase tracking-[0.4em] text-bpf-secondary mb-8">
                Voices of Empowerment
              </p>
              <blockquote className="text-3xl lg:text-5xl font-extrabold tracking-tighter leading-[1.2] text-bpf-on-surface italic mb-12 font-headline">
                &quot;I learned that my voice is a tool for change, just like the
                seeds I plant in our communal garden. The arbor didn&apos;t just
                give us shade; it gave us the knowledge to plant our own futures.&quot;
              </blockquote>
              <div className="flex items-center gap-6">
                <div className="h-px w-12 bg-bpf-primary" />
                <div>
                  <h4 className="text-xl font-bold font-headline">Amina K.</h4>
                  <p className="text-xs uppercase tracking-[0.2em] text-bpf-outline font-medium">
                    2023 Program Graduate &amp; Community Leader
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-bpf-outline/20 flex items-center justify-center text-bpf-primary hover:bg-bpf-primary hover:text-white transition-all active:scale-95">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-12 h-12 rounded-full border border-bpf-outline/20 flex items-center justify-center text-bpf-primary hover:bg-bpf-primary hover:text-white transition-all active:scale-95">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Subtle Blob */}
      <div className="absolute bottom-0 left-0 w-96 h-96 organic-blob bg-bpf-tertiary-fixed/20 -z-0 blur-3xl -translate-x-1/2 pointer-events-none" />
    </section>
  );
}

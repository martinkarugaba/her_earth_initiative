export function TestimonialsSection() {
  return (
    <section className="py-32 bg-bpf-surface-container-low relative overflow-hidden">
      {/* Organic Background Shapes */}
      <div className="absolute top-20 right-0 w-[40rem] h-[40rem] organic-blob bg-bpf-primary-fixed opacity-10 -rotate-12 translate-x-1/3" />
      <div className="absolute bottom-20 left-0 w-[30rem] h-[30rem] organic-blob bg-bpf-secondary-fixed opacity-10 rotate-12 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-20 text-center lg:text-left">
          <span className="text-bpf-primary font-bold tracking-widest uppercase text-xs">
            VOICES OF CHANGE
          </span>
          <h2 className="text-5xl md:text-6xl font-extrabold font-headline mt-4">
            <span className="italic">Heartfelt</span> Stories
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
          {/* Main Featured Testimonial */}
          <div className="w-full lg:w-3/5 relative group">
            <div className="absolute -top-12 -left-12 opacity-20 group-hover:opacity-40 transition-opacity">
              <span className="material-symbols-outlined text-[12rem] font-bold text-bpf-primary">
                format_quote
              </span>
            </div>
            <div className="bg-bpf-primary text-bpf-on-primary p-12 md:p-16 leaf-card editorial-shadow relative z-20">
              <p className="text-2xl md:text-3xl font-medium italic mb-12 leading-relaxed">
                &ldquo;The entrepreneurship training I received from Blessed
                Pillars Foundation gave me the practical business skills to
                launch my own community store. It completely changed my
                life.&rdquo;
              </p>
              <div className="flex items-center gap-6">
                <div className="relative">
                  <img
                    alt="Damalie Akankwasa"
                    className="w-20 h-20 rounded-full ring-4 ring-white/20 object-cover"
                    src="/images/childrenposeforaphoto.jpeg"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-bpf-secondary-container rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-xs">
                      verified
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-xl">Damalie Akankwasa</h4>
                  <p className="text-sm opacity-80 font-bold uppercase tracking-wider">
                    Entrepreneurship Training
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping Side Testimonials */}
          <div className="w-full lg:w-2/5 flex flex-col gap-8 -mt-8 lg:mt-0">
            {/* Sarah */}
            <div className="bg-bpf-surface-container-lowest p-10 leaf-card-reverse editorial-shadow hover:scale-105 transition-transform duration-500 relative z-30 lg:-ml-12">
              <div className="absolute top-4 right-8 opacity-10">
                <span className="material-symbols-outlined text-6xl">
                  format_quote
                </span>
              </div>
              <p className="text-lg italic text-bpf-on-surface mb-8 relative z-10">
                &ldquo;Thanks to the tailoring program, I now afford my
                children&apos;s school fees. The sewing machine and skills I
                received have made me completely self-reliant.&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <img
                  alt="Kabagenyi Jane"
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-bpf-primary-fixed"
                  src="/images/childrenreceiveshoolmaterials.jpeg"
                />
                <div>
                  <h4 className="font-bold text-bpf-primary">Kabagenyi Jane</h4>
                  <p className="text-xs text-bpf-on-surface-variant font-bold uppercase">
                    Tailoring Graduate
                  </p>
                </div>
              </div>
            </div>

            {/* Maria */}
            <div className="bg-bpf-surface-container-lowest p-10 leaf-card-reverse editorial-shadow hover:scale-105 transition-transform duration-500 relative z-10">
              <div className="absolute top-4 right-8 opacity-10">
                <span className="material-symbols-outlined text-6xl">
                  format_quote
                </span>
              </div>
              <p className="text-lg italic text-bpf-on-surface mb-8 relative z-10">
                &ldquo;Through the business development skills training, I
                learned how to manage finances, market my products, and grow my
                small business sustainably.&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <img
                  alt="Nyakaisiki Priscillar"
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-bpf-secondary-fixed"
                  src="/images/women-farming.jpeg"
                />
                <div>
                  <h4 className="font-bold text-bpf-primary">Nyakaisiki Priscillar</h4>
                  <p className="text-xs text-bpf-on-surface-variant font-bold uppercase">
                    Business Skills Graduate
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

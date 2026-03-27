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
                &ldquo;Through the scholarship program, I&apos;ve not only
                gained education but also the confidence to lead my
                village&apos;s council. The support system is unlike any
                other.&rdquo;
              </p>
              <div className="flex items-center gap-6">
                <div className="relative">
                  <img
                    alt="Fatima"
                    className="w-20 h-20 rounded-full ring-4 ring-white/20 object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNvB48u2yRAZHoPTOvk3hq8mXPSwg8GUpgB3OlIc7p9z9KpliUPVQClz9lZt9DaBMf5Ufkt6PwJDsdK0Km9yMz90wprzNrZYfvHvuzbZ97SBPefClH9I2jQK4zEi1tWdC4WtNwDx6Ipodqu04bkxmefN1ZD3YznL6LCvKDIaI9GWC6hv_KB81QL6NvYH80nKaOu9btMCo-Nq7IEbaY2oVnvIZ_z_IIe-WoYD_Y498Az22AVBxMVKeWea1WGMcGPFJSjW_wx5_GCloc"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-bpf-secondary-container rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-xs">
                      verified
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-xl">Fatima K.</h4>
                  <p className="text-sm opacity-80 font-bold uppercase tracking-wider">
                    Youth Representative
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
                &ldquo;The clean water initiative changed everything. We no
                longer spend hours trekking; our children are healthier and back
                in school.&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <img
                  alt="Sarah"
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-bpf-primary-fixed"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3PPONGgIH68HP5G81d0JIgZZorI-tXhHIfSkAuF4lDDjwTGpQgnSvE5wLzCluXMStRapshC-EWFMKJBnP2SbPIV7wni-VMFblZu2I3RhDbL7VWSz0Oc7R9RKoHHYrt99ohdK0ixWZaQpyPKqdvlf9Zcp5yoEi1ubuSHJBAI7mWzVpocxKgfz8Itz0nBeFkvPenYqb_UXjiySD3bm4wlWTacteetXh-l6XxwSFTATTSsSMw1C9mwlBy7mUHUIR9iVw8S5NqmagUXSl"
                />
                <div>
                  <h4 className="font-bold text-bpf-primary">Sarah M.</h4>
                  <p className="text-xs text-bpf-on-surface-variant font-bold uppercase">
                    Community Head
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
                &ldquo;The micro-endowment gave our textile cooperative the loom
                we needed to export our work. We are finally
                self-sufficient.&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <img
                  alt="Maria"
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-bpf-secondary-fixed"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZVdqOiJiRh_NdTAxFel3PM_O6AU3WsFlDPZPiKx9o3V4W-IycLyGHO7NZzRK-Kwbd0ntN4dQZ6Af_SplNHqcQ-FVNw-IsleFJXlVTxjrcZMWNEypqvdsyKSnjDRm6gL4KT4nOh7fmPbKmBaYnc7PVyJ-6hIQ2ivFJ5X8vyStlkOznb2unYiurqLDbXmnqmrGkJhR0JsjTUVAQrCAi1iaKDWJcUCBwynaUP2tLV7acDl1gy0uMdJbK8q_u0OxS-hH1_AuFviyGXZO"
                />
                <div>
                  <h4 className="font-bold text-bpf-primary">Maria R.</h4>
                  <p className="text-xs text-bpf-on-surface-variant font-bold uppercase">
                    Cooperative Founder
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

import Image from "next/image";

export function TestimonialsSection() {
  return (
    <section id="insights" className="mt-24 md:mt-40 px-5 sm:px-8 lg:px-12 max-w-[1536px] mx-auto">
      <div className="relative bg-bpf-primary-container rounded-[2.5rem] md:rounded-[4rem] p-10 sm:p-14 md:p-24 lg:p-32 overflow-hidden">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWMHKbz4Go1TsgwV7WceMjV9HMbAX5SXsviUkVR9arC7ga3i55D5BhVuGxAjJLEgUoR78BRdeMjEtekYEDHtz7bQGoUtRA78q6J9eweVz0jiUN3WJL_aVZ-8BGLDrYeqizTvLWXVglfQnk7wkd0F4x_2L8ASZfJzH_8_YIdeUKcEgnzeB-wejZM65U2G_Zhc_4rAdCTYdRy-7fq-dtbmpmBAezkgV59JHV_16cKNmmvIckRRObDEYJVCqdpqS7rzh0iLBLdvhj1sQv"
          alt="Close up texture of mossy forest bark"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center text-bpf-on-primary">
          <span className="material-symbols-outlined text-7xl text-bpf-secondary-fixed mb-12">
            format_quote
          </span>
          <h3 className="text-3xl md:text-5xl font-medium italic leading-tight mb-16">
            "The trees we plant today are the pillars of my grandchildren&apos;s
            tomorrow. We are not just restoring forests; we are rebuilding the
            resilience of our homes."
          </h3>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-bpf-secondary p-1 mb-6 editorial-shadow">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDZe1PjaAhgCVT2YAYlUC_dUrWMkylKR-HwSR-vTG_whYplmeyEG_uI9SbN6Jf9w2hO8a93b52IU43gwGcaCesS1h2BJB29pVj3tDx8myouFOybsPmPQhg3iMKcFdkunKfzDFBJ1hSo1AK7W95EqG_HmMb68w08IzebLqstzu2ZgzlZajw1djHbTaLHnYRa-0K9F3XUjKD6zgujQu4ux8wuSxw0cqKnAk4E9BpFts5SPzUcRGfx2w50AqKPoiyMniu5jipbXW7zMxH"
                alt="Adyeri Beatrice smiling warmly"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <p className="text-xl font-black">Adyeri Beatrice</p>
            <p className="text-bpf-on-primary-container font-bold uppercase tracking-[0.14em] text-xs sm:text-sm mt-1">
              Community Leader, Kabarole District
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

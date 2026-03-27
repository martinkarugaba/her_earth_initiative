import Image from "next/image";

export function ImpactSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="w-full aspect-square bg-surface-container rounded-full relative overflow-hidden flex items-center justify-center">
            <div className="w-[85%] h-[85%] border-8 border-primary-fixed rounded-full border-t-primary animate-pulse"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <span className="text-6xl font-black font-headline text-primary mb-2">94%</span>
              <span className="text-lg font-bold text-on-surface uppercase tracking-widest">Retention Rate</span>
              <p className="text-sm text-on-surface-variant mt-4 max-w-xs">Of our female-led cooperatives achieve financial independence within 18 months.</p>
            </div>
          </div>

          <div className="absolute -top-4 -right-4 bg-secondary-fixed p-6 rounded-2xl editorial-shadow max-w-[200px] leaf-shape-tr-bl">
            <span className="text-3xl font-bold text-on-secondary-fixed font-headline">450+</span>
            <p className="text-xs font-bold text-on-secondary-fixed-variant uppercase mt-1">Villages Reached</p>
          </div>

          <div className="absolute -bottom-8 -left-8 bg-surface-container-highest p-6 rounded-2xl editorial-shadow max-w-[220px]">
            <div className="flex -space-x-3 mb-3">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNvB48u2yRAZHoPTOvk3hq8mXPSwg8GUpgB3OlIc7p9z9KpliUPVQClz9lZt9DaBMf5Ufkt6PwJDsdK0Km9yMz90wprzNrZYfvHvuzbZ97SBPefClH9I2jQK4zEi1tWdC4WtNwDx6Ipodqu04bkxmefN1ZD3YznL6LCvKDIaI9GWC6hv_KB81QL6NvYH80nKaOu9btMCo-Nq7IEbaY2oVnvIZ_z_IIe-WoYD_Y498Az22AVBxMVKeWea1WGMcGPFJSjW_wx5_GCloc"
                alt="Profile photo"
                width={40}
                height={40}
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3PPONGgIH68HP5G81d0JIgZZorI-tXhHIfSkAuF4lDDjwTGpQgnSvE5wLzCluXMStRapshC-EWFMKJBnP2SbPIV7wni-VMFblZu2I3RhDbL7VWSz0Oc7R9RKoHHYrt99ohdK0ixWZaQpyPKqdvlf9Zcp5yoEi1ubuSHJBAI7mWzVpocxKgfz8Itz0nBeFkvPenYqb_UXjiySD3bm4wlWTacteetXh-l6XxwSFTATTSsSMw1C9mwlBy7mUHUIR9iVw8S5NqmagUXSl"
                alt="Profile photo"
                width={40}
                height={40}
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZVdqOiJiRh_NdTAxFel3PM_O6AU3WsFlDPZPiKx9o3V4W-IycLyGHO7NZzRK-Kwbd0ntN4dQZ6Af_SplNHqcQ-FVNw-IsleFJXlVTxjrcZMWNEypqvdsyKSxnjDRm6gL4KT4nOh7fmPbKmBaYnc7PVyJ-6hIQ2ivFJ5X8vyStlkOznb2unYiurqLDbXmnqmrGkJhR0JsjTUVAQrCAi1iaKDWJcUCBwynaUP2tLV7acDl1gy0uMdJbK8q_u0OxS-hH1_AuFviyGXZO"
                alt="Profile photo"
                width={40}
                height={40}
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
            </div>
            <p className="text-sm font-medium italic">&quot;Blessed Pillars didn&apos;t just give us resources, they gave us a voice.&quot;</p>
          </div>
        </div>

        <div>
          <span className="label-md text-secondary font-bold tracking-widest uppercase">REAL WORLD CHANGE</span>
          <h2 className="text-4xl md:text-5xl font-extrabold font-headline mt-4 mb-8">Measurable growth, rooted in empathy.</h2>
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="mt-1 w-12 h-12 bg-primary-fixed rounded-full shrink-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-on-primary-fixed">water_drop</span>
              </div>
              <div>
                <h4 className="text-xl font-bold font-headline mb-2">Resource Equity</h4>
                <p className="text-on-surface-variant leading-relaxed">Redistributing water and energy solutions to marginalized agricultural clusters.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="mt-1 w-12 h-12 bg-tertiary-fixed rounded-full shrink-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-on-tertiary-fixed">school</span>
              </div>
              <div>
                <h4 className="text-xl font-bold font-headline mb-2">Knowledge Weaving</h4>
                <p className="text-on-surface-variant leading-relaxed">Bridging generational gaps through our &apos;Wisdom Exchange&apos; mentorship programs.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="mt-1 w-12 h-12 bg-secondary-fixed rounded-full shrink-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-on-secondary-fixed">paid</span>
              </div>
              <div>
                <h4 className="text-xl font-bold font-headline mb-2">Micro-Endowments</h4>
                <p className="text-on-surface-variant leading-relaxed">Low-interest funding for regenerative start-ups owned by local women.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

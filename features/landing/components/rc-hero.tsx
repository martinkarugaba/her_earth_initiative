import Image from "next/image";
import Link from "next/link";

export function RcHero() {
  return (
    <section
      id="our-mission"
      className="relative min-h-190 lg:min-h-230 flex items-center max-w-384 mx-auto px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center w-full py-10 lg:py-0">
        <div className="md:col-span-7 z-10">
          <p className="text-[11px] sm:text-xs tracking-[0.2em] uppercase font-bold text-bpf-secondary mb-6">
            Blessed Pillars Foundation
          </p>
          <h1 className="text-[clamp(3.2rem,10vw,6.7rem)] font-extrabold leading-[0.9] tracking-tighter text-bpf-primary-container mb-8">
            Beacons of
            <br />
            Hope.
          </h1>

          <p className="text-lg md:text-2xl text-bpf-on-surface-variant max-w-xl leading-relaxed font-medium">
            Empowering the matriarchs of Kabarole, Ntoroko, and Kyenjojo to restore
            Uganda&apos;s ancient forest canopies.
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-bpf-primary text-bpf-on-primary px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:opacity-90 transition-opacity"
            >
              Join the Canopy
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center bg-bpf-surface-container-high text-bpf-primary px-8 sm:px-10 py-4 sm:py-5 rounded-full font-semibold text-base sm:text-lg hover:bg-bpf-surface-container-highest transition-colors"
            >
              Our Story
            </Link>
          </div>
        </div>

        <div className="md:col-span-5 relative flex justify-end">
          <div className="w-full max-w-140 h-125 sm:h-155 lg:h-175 arched-mask overflow-hidden bg-bpf-primary-container editorial-shadow">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyQMyn3sb2mp4yPfdxg8XblUhyLvG3aAHth8u7SrKLdhNZf8kdixZKsIZ7dr4qvVGgGkbzRv_8oUc9gDiazNocwPZOpvOAkPjMdp_uK0MFhfKXOBZPy0sedIiQ2LniET6z0x1IyQ4cPaE_T62WCQvx4utUn4BAmkluzuKVXemGd3vxcVSS8LETdC-ljV375rqo6GHFqToQyQug6_zzgKw6F-BNEWaIX-CV6wgehDXoeSRzbrR7sHrpQAj60aM6qzneDJUpYdWkWtVp"
              alt="Breathtaking shot of the Rwenzori region forest canopy showing lush green rolling hills and mist"
              className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-700"
            />
          </div>

          <div className="absolute -bottom-8 -left-8 bg-bpf-tertiary-container w-40 h-40 sm:w-48 sm:h-48 rounded-full flex flex-col items-center justify-center text-bpf-on-tertiary-container text-center editorial-shadow">
            <span className="text-3xl sm:text-4xl font-black">12k+</span>
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.16em] uppercase mt-1">
              Saplings
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

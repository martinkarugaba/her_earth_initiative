import Image from "next/image";

export function ProgramMitigation() {
  return (
    <section className="py-32 px-8 lg:px-24 grid lg:grid-cols-12 gap-16 items-center">
      <div className="lg:col-span-7">
        <div className="relative group">
          <div className="relative w-full h-150 rounded-t-full overflow-hidden">
            <Image
              src="/images/man-planting-seedlings.jpg"
              alt="Community member planting climate-resilient seedlings in Western Uganda"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          {/* Data Floating Card */}
          <div className="absolute -bottom-10 -right-4 md:-right-10 bg-bpf-tertiary-container p-10 rounded-full text-white shadow-xl w-48 h-48 md:w-60 md:h-60 flex flex-col justify-center items-center text-center">
            <span className="text-4xl md:text-5xl font-black">2,000+</span>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-80 mt-2">
              Resilient Seedlings
            </span>
          </div>
        </div>
      </div>
      <div className="lg:col-span-5 pt-12 lg:pt-0">
        <span className="text-bpf-secondary font-black text-6xl opacity-10 block mb-4 italic">
          01
        </span>
        <h2 className="text-5xl lg:text-6xl font-extrabold text-bpf-primary-container mb-8 leading-tight tracking-tight">
          Climate <br />
          Mitigation
        </h2>
        <p className="text-lg text-bpf-on-surface-variant leading-relaxed mb-8">
          Distributing over 2,000 climate-resilient seedlings to women farmers to restore ecosystems, combat soil erosion, and sequester carbon through sustainable agroforestry.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-bpf-primary-container text-bpf-on-primary px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
            The Strategy
          </button>
          <button className="bg-bpf-surface-container-high text-bpf-primary-container px-8 py-4 rounded-full font-bold hover:bg-bpf-surface-container-highest transition-colors">
            Watch Video
          </button>
        </div>
      </div>
    </section>
  );
}
import Image from "next/image";
import Link from "next/link";

export function ProgramRelief() {
  return (
    <section className="py-32 px-5 sm:px-8 lg:px-24 grid lg:grid-cols-2 gap-20 items-center overflow-hidden bg-bpf-surface">
      <div className="relative">
        <div className="absolute -top-10 -left-10 w-full h-full bg-bpf-tertiary-fixed rounded-full -z-10"></div>
        <div className="relative w-full h-[500px] md:h-[600px] rounded-t-full overflow-hidden shadow-2xl">
          <Image
            src="/images/womencattlefarming.jpeg"
            alt="Women engaged in cattle farming as part of livelihood recovery and disaster resilience efforts"
            fill
            className="object-cover"
          />
        </div>
        {/* Urgency Tag */}
        <div className="absolute bottom-10 left-4 md:left-10 bg-bpf-tertiary-container text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-black flex items-center gap-3">
          <span className="material-symbols-outlined">warning</span>
          <span className="text-sm md:text-base tracking-wider">24/7 READINESS</span>
        </div>
      </div>
      <div>
        <span className="text-bpf-tertiary font-black text-6xl opacity-10 block mb-4 italic">
          07
        </span>
        <h2 className="text-5xl lg:text-6xl font-extrabold text-bpf-tertiary mb-8 leading-tight tracking-tight">
          Emergency <br />
          Relief
        </h2>
        <p className="text-lg text-bpf-on-surface-variant leading-relaxed mb-8">
          Providing immediate aid during floods, landslides, or droughts, followed by long-term recovery efforts to rebuild resilient livelihoods and ecosystems.
        </p>
        <Link
          className="inline-flex items-center gap-4 text-bpf-tertiary font-black text-xl hover:translate-x-4 transition-transform"
          href="/programs/relief"
        >
          How We Respond <span className="material-symbols-outlined">arrow_forward</span>
        </Link>
      </div>
    </section>
  );
}
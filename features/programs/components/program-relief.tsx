import Image from "next/image";
import Link from "next/link";

export function ProgramRelief() {
  return (
    <section className="py-32 px-5 sm:px-8 lg:px-24 grid lg:grid-cols-2 gap-20 items-center overflow-hidden bg-bpf-surface">
      <div className="relative">
        <div className="absolute -top-10 -left-10 w-full h-full bg-bpf-tertiary-fixed rounded-full -z-10"></div>
        <div className="w-full h-[500px] md:h-[600px] rounded-t-[9999px] overflow-hidden shadow-2xl">
          <img
            className="w-full h-full object-cover"
            alt="Humanitarian worker delivering relief supplies in a rugged terrain during a flood aftermath"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaw4G4ciZbJClgH8kwwsOt7AWdWA4RiBh6YGK_whjnZC_IdcSkaQhTBYrYqMt22INnrdAbKojy-gUKqE7GgPbF20h5khgBLvjqCcClR3LQTRkbvsNUpOxORoeyBeIV7PP_DuTFkbRpCZ0mo5RCsu_yfe6YbhKXxk9rbPH2dapx8oLsw6zScyNJ8Me65QIpL4Mm75P9F1WvtBxq9kWNVWDWeekyE2NXcm0ObfuQOe_EemrSy-sfXRgX1Gwql4NKBJzoUnJAt3Uo2YhX"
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
          In moments of crisis—be it extreme weather or regional instability—our rapid
          response teams provide life-saving relief, focusing on food security, temporary
          shelter, and mobile medical care for displaced families.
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
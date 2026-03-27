import Image from "next/image";

export function ProgramYouth() {
  return (
    <section className="py-32 px-5 sm:px-8 lg:px-24 grid lg:grid-cols-2 gap-20 items-center">
      <div className="order-2 lg:order-1">
        <span className="text-bpf-secondary font-black text-6xl opacity-10 block mb-4 italic">
          03
        </span>
        <h2 className="text-5xl lg:text-6xl font-extrabold text-bpf-primary-container mb-8 leading-tight tracking-tight">
          Youth <br />
          Empowerment
        </h2>
        <p className="text-lg text-bpf-on-surface-variant leading-relaxed mb-8">
          Offering scholarships, mentorship, and technical skilling in climate-smart agriculture to empower 500+ women and girls as leaders in environmental protection.
        </p>
        <div className="flex flex-wrap gap-3 mb-10">
          <span className="bg-bpf-secondary-container px-6 py-2 rounded-full text-bpf-on-secondary-container font-bold text-sm">
            Scholarships
          </span>
          <span className="bg-bpf-secondary-container px-6 py-2 rounded-full text-bpf-on-secondary-container font-bold text-sm">
            Climate-Smart Ag
          </span>
          <span className="bg-bpf-secondary-container px-6 py-2 rounded-full text-bpf-on-secondary-container font-bold text-sm">
            VSLAs
          </span>
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <div className="relative rounded-l-[9999px] w-full h-[500px] md:h-[700px] overflow-hidden shadow-2xl md:rotate-3 hover:rotate-0 transition-transform duration-500">
          <Image
            src="/images/childrenreceiveshoolmaterials.jpeg"
            alt="Young students receiving school materials as part of BPF's youth empowerment and education initiatives"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
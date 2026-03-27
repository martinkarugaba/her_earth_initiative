import Image from "next/image";

export function ProgramCbm() {
  return (
    <section className="py-32 px-5 sm:px-8 lg:px-24 bg-bpf-surface-container-low overflow-hidden relative">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-16">
        <div className="w-full lg:w-1/2 relative">
          <div className="relative w-full aspect-[4/5] rounded-full overflow-hidden border-[12px] md:border-[16px] border-bpf-surface shadow-2xl">
            <Image
              src="/images/womenintraining2.jpeg"
              alt="Community members participating in a Community Based Monitoring (CBM) training session"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="w-full lg:w-1/2">
          <span className="text-bpf-secondary font-black text-6xl opacity-10 block mb-4 italic">
            02
          </span>
          <h2 className="text-5xl lg:text-6xl font-extrabold text-bpf-primary-container mb-8 leading-tight tracking-tight">
            Community Based <br />
            Management (CBM)
          </h2>
          <p className="text-lg text-bpf-on-surface-variant leading-relaxed mb-8">
            Combining indigenous knowledge with participatory data collection to track rainfall patterns and crop performance, informing timely decision-making and local planning.
          </p>
          <div className="grid grid-cols-2 gap-4 md:gap-8 mb-8">
            <div className="bg-bpf-surface p-6 rounded-2xl">
              <div className="text-bpf-primary font-bold text-3xl mb-1 mt-1">100%</div>
              <div className="text-bpf-on-surface-variant text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                Local Monitoring
              </div>
            </div>
            <div className="bg-bpf-surface p-6 rounded-2xl">
              <div className="text-bpf-primary font-bold text-3xl mb-1 mt-1">550+</div>
              <div className="text-bpf-on-surface-variant text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                Trained Stewards
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
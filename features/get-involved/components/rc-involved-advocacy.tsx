import Image from "next/image";

export function RcInvolvedAdvocacy() {
  return (
    <section className="py-32 px-8 md:px-16" id="advocacy">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-bpf-primary mb-8 leading-tight">
            Leadership Training for the Next Generation
          </h2>
          <p className="text-lg text-bpf-on-surface-variant mb-10">
            Our advocacy programs empower girls and young women in Kabarole, Ntoroko, and Kyenjojo to lead environmental policy discussions and community protection initiatives.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-bpf-surface-container-low rounded-2xl">
              <h4 className="font-bold text-bpf-primary mb-2">Policy Training</h4>
              <p className="text-sm">Navigating environmental laws and local bylaws.</p>
            </div>
            <div className="p-6 bg-bpf-surface-container-low rounded-2xl">
              <h4 className="font-bold text-bpf-primary mb-2">Public Speaking</h4>
              <p className="text-sm">Voice development for community town halls.</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-500 pill-mask w-full aspect-square border-12 border-bpf-secondary-container p-4">
            <div className="rounded-500 pill-mask w-full h-full overflow-hidden relative">
              <Image
                src="/images/womenatpigsty.jpeg"
                alt="Young women leaders gathered at a community project site, leading advocacy and action"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

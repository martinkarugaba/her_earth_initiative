import Image from "next/image";
import Link from "next/link";

export function WomenLedLeadership() {
  return (
    <section className="relative py-24 bg-bpf-surface-container-low/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          
          {/* Left Text Column */}
          <div className="lg:w-1/2 space-y-8">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-bpf-on-surface">
              Empowering <span className="italic">Women & Youth</span>
            </h2>
            <p className="font-body text-lg text-bpf-on-surface-variant leading-relaxed">
              Our foundation operates with a deep commitment to the potential of every human being, 
              focusing heavily on youth, with more than 60% of our initiatives targeting girls 
              and young women. We passionately equip them with the social, economic, and 
              financial support needed to overcome challenges and achieve self-sufficiency.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="w-8 h-px bg-bpf-secondary" />
                <p className="font-bold text-bpf-secondary uppercase tracking-widest text-xs">
                  Cultivating Self-Sufficiency
                </p>
              </div>
              <Link href="/programs" className="inline-block px-8 py-3 border-2 border-bpf-primary text-bpf-primary rounded-full font-bold hover:bg-bpf-primary hover:text-white transition-all text-center">
                Learn About Our Programs
              </Link>
            </div>
          </div>

          {/* Right Images Column */}
          <div className="lg:w-1/2 relative h-[500px] w-full">
            {/* Background Image Layer */}
            <div className="absolute top-0 right-0 w-2/3 h-4/5 leaf-card-reverse overflow-hidden editorial-shadow z-20 bg-white">
              <img
                className="w-full h-full object-cover"
                alt="Professional woman leader in a sustainable office"
                src="/images/womenintraining.jpeg"
              />
            </div>
            {/* Foreground Image Layer */}
            <div className="absolute bottom-0 left-0 w-1/2 h-2/3 leaf-card overflow-hidden editorial-shadow border-8 border-bpf-surface-container z-30 bg-white">
              <img
                className="w-full h-full object-cover"
                alt="Smiling female community organizer"
                src="/images/womenintraining.jpeg"
              />
            </div>
            {/* Decorative Blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-bpf-primary/20 rounded-full blur-2xl -z-10" />
          </div>
          
        </div>
      </div>
    </section>
  );
}

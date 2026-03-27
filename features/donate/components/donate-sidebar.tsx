import Link from 'next/link';

export function DonateSidebar() {
  return (
    <div className="space-y-12">
      {/* Layered Image Card */}
      <div className="relative">
        <div className="leaf-shape-tl-br overflow-hidden editorial-shadow aspect-[4/5] bg-bpf-surface-container-highest">
          <img
            alt="Warm sunlight illuminating hands planting a young sapling in rich soil"
            className="w-full h-full object-cover"
            src="/images/childrenposeforaphoto.jpeg"
          />
        </div>
        {/* Overlapping Metric Card */}
        <div className="absolute -bottom-6 -left-6 bg-bpf-secondary text-white p-8 rounded-[1.5rem] editorial-shadow max-w-[240px]">
          <span className="font-headline text-4xl font-extrabold block mb-2">
            15k+
          </span>
          <p className="text-sm font-medium leading-snug opacity-90">
            Trees planted through community donations this year alone.
          </p>
        </div>
      </div>

      {/* Impact Story Card */}
      <div className="bg-bpf-surface-container-low p-8 rounded-[1.5rem] space-y-4">
        <div className="w-12 h-12 bg-bpf-primary-fixed rounded-full flex items-center justify-center text-bpf-on-primary-fixed">
          <span className="material-symbols-outlined">hub</span>
        </div>
        <h3 className="font-headline text-xl font-bold">
          The Multiplier <span className="italic">Effect</span>
        </h3>
        <p className="text-bpf-on-surface-variant text-sm leading-relaxed">
          For every $100 donated, we are able to provide specialized training
          and equipment for three local farmers, ensuring food security for up
          to 12 families.
        </p>
        <Link
          className="inline-flex items-center gap-2 text-bpf-primary font-bold text-sm uppercase tracking-wider group"
          href="#"
        >
          Our Full Impact Report
          <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
            arrow_forward
          </span>
        </Link>
      </div>

      {/* Testimonial */}
      <div className="flex items-start gap-6 px-4">
        <div className="shrink-0 w-16 h-16 rounded-full ring-2 ring-bpf-primary overflow-hidden">
          <img
            alt="Portrait of a smiling local community leader"
            className="w-full h-full object-cover"
            src="/images/childrenreceiveshoolmaterials.jpeg"
          />
        </div>
        <div>
          <p className="italic text-bpf-on-surface-variant mb-3">
            &ldquo;The support from Blessed Pillars allowed us to double our
            harvest during the dry season. We are finally thriving.&rdquo;
          </p>
          <span className="font-bold text-sm">— Amina K., Program Lead</span>
        </div>
      </div>
    </div>
  );
}

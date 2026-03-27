import Image from "next/image";

const archiveImages = [
  {
    src: "/images/women-farming.jpeg",
    alt: "A group of smiling school children in a brightly lit classroom",
    shape: "rounded-full",
    grayscale: true,
    offsetTop: false,
  },
  {
    src: "/images/womenatpigsty.jpeg",
    alt: "Lush vegetable garden growing in a community plot",
    shape: "leaf-shape-2",
    grayscale: false,
    offsetTop: true,
  },
  {
    src: "/images/womeninfloricultew.jpeg",
    alt: "Diverse team of volunteers discussing around a wooden table",
    shape: "leaf-shape-1",
    grayscale: true,
    offsetTop: false,
  },
  {
    src: "/images/womeninsidetraining.jpeg",
    alt: "Clean water flowing from a newly installed community well",
    shape: "rounded-full",
    grayscale: false,
    offsetTop: true,
  },
];

export function ArchiveSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 mb-32">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-xl">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-bpf-on-surface mb-4">
            The Living <span className="italic">Archive</span>
          </h2>
          <p className="text-bpf-on-surface-variant">
            A visual journey through the lives transformed and landscapes
            restored by our global family.
          </p>
        </div>
        <button className="text-bpf-primary font-bold flex items-center gap-2 group">
          View Full Report
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
            chevron_right
          </span>
        </button>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {archiveImages.map((img) => (
          <div
            key={img.alt}
            className={`aspect-square ${img.shape} overflow-hidden ${
              img.offsetTop ? "mt-12" : ""
            }`}
          >
            <img
              alt={img.alt}
              className={`w-full h-full object-cover ${
                img.grayscale
                  ? "grayscale hover:grayscale-0 transition-all duration-500"
                  : ""
              }`}
              src={img.src}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

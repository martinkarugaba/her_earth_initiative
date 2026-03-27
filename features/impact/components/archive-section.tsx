const archiveImages = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBr2_3pdp4OnpHsbD_jzY85t61YrzlumtVQtBGjuQrFRC3ygVKg3vbgFMfGkSem806iWqA4UQBdTveWpUmu8sFIIogytMU0L7MXCkK0lCQPUmEknMFeuNrpij5xBNeMPvaUYVT13smgiK4SOaMCyX5n5VtTYOu8-xoygeyUFyeo-e36RxHdyVdDtot379ULFeJ2tkziEalM3SZqfLOuBRj2qqE6GBj_l0BPR-wZJDLGRIcqEUYrMhehrlD7C6mXTj-huAugEtGM0U-e",
    alt: "A group of smiling school children in a brightly lit classroom",
    shape: "rounded-full",
    grayscale: true,
    offsetTop: false,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5veQNGuPOUpO9TMG3Fe_NJQWs5y-M4ls1yCsKD_isxwTkYP2g3YlDKtPqV42b6ag4VNPGtL-dqLjHy5k-uvtfxHoj57LgyB2-jKMgZeFDD85OKC6DE2em4Bham8fkzC0d3pNDLZjwWjbFkhZXQTsVa0o5kNxNyN7Pj_vjn1tercH3NbYrKvvvTurWHM-xnHooLxv3HMROpRBQxPnFXRogV2QTnv3vvnuf_qiegyG6JKY7Yr2aRX-vo4W_pG8eHLUOMd994OpR4jGE",
    alt: "Lush vegetable garden growing in a community plot",
    shape: "leaf-shape-2",
    grayscale: false,
    offsetTop: true,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCpq3ddNcNTPPjweOC-fLhisWfU7I_HUgBOx01fniVvDi65UUuBYJ06FmwLnE3UiyQGwc2yYn44gRb2hmaYIc3HIk7vVRQbZbnQDUP029SWBYfhyqD6VEI-d5SfN-HTK6Wc_T-XRPUY2vmblRly187i2pi-klQBh4tFOyq6DmTWMtDIHsfTyaGR3lGv2MCAf_lmbFDjWLqKsFpr5XG59h_r-MU2fxdW0QkXnES30sJpzTM4yhS42w_YS3Q8D35ZmyOBG8kSCEST7zQ",
    alt: "Diverse team of volunteers discussing around a wooden table",
    shape: "leaf-shape-1",
    grayscale: true,
    offsetTop: false,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCKvGcdz3Je0rmQNx05G4HXJtvgeRjJTjxzZLkdByZK3RclzRyO8AIpf_IF4KPlFflTWDd0-HqM16YJQbYsQeoY17sfM96InnY-zj6f2CvI61G8_JGwtZ9aZvcLda8GqXp6EydpY3u2k1zNb0EGts4_2j_3UwgGRiHWOm1XaT8V8xZyUuiUGOKDve3zs3I8wTL13NJ3QRlPmq-TDQDpCnqgkXn8_0TbDjkmTFv8KNsetcRBY27wfttzwyyXIRPx0nTKCW0h5Zsv0z8",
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

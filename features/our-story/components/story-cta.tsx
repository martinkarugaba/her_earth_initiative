import Link from "next/link";

export function StoryCta() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center relative z-10">
        <div className="inline-block p-4 bg-bpf-tertiary-fixed text-bpf-on-tertiary-fixed rounded-full mb-8">
          <span className="material-symbols-outlined">nature_people</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-extrabold text-bpf-primary mb-8 tracking-tight leading-[1.02]">
          Become a Pillar of
          <br />
          Change Today
        </h2>

        <p className="text-xl text-bpf-on-surface-variant mb-12 max-w-2xl mx-auto">
          Join our mission to empower marginalized communities. Every contribution builds a more
          resilient Western Uganda.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/donate"
            className="bg-bpf-primary text-bpf-on-primary px-10 py-5 rounded-full font-bold text-lg shadow-xl hover:-translate-y-1 transition-transform"
          >
            Donate to a Project
          </Link>
          <Link
            href="/contact"
            className="bg-bpf-surface-container-high text-bpf-on-surface px-10 py-5 rounded-full font-bold text-lg hover:bg-bpf-surface-container-highest transition-colors"
          >
            Join Our Volunteer Network
          </Link>
        </div>
      </div>

      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-bpf-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 translate-x-1/4 w-80 h-80 bg-bpf-tertiary-container/5 rounded-full blur-3xl" />
    </section>
  );
}

import Link from "next/link";

export function ProgramsCta() {
  return (
    <section className="py-24 px-5 sm:px-8 lg:px-24 mb-20 bg-bpf-surface">
      <div className="bg-bpf-secondary-container rounded-[40px] md:rounded-[80px] p-10 md:p-16 lg:p-24 relative overflow-hidden text-center flex flex-col items-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-bpf-secondary/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-bpf-secondary/10 rounded-full -ml-48 -mb-48"></div>
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-bpf-on-secondary-container mb-10 max-w-4xl leading-tight">
          Will you help strengthen a pillar?
        </h2>
        <p className="text-xl md:text-2xl text-bpf-on-secondary-container/80 mb-12 max-w-2xl font-medium">
          Join our network of partners and donors to ensure these programs grow for decades to
          come.
        </p>
        <div className="flex flex-col md:flex-row gap-6 w-full md:w-auto">
          <Link
            href="/donate"
            className="bg-bpf-primary-container text-bpf-on-primary text-lg md:text-xl px-12 py-5 md:py-6 rounded-full font-black hover:scale-105 transition-transform flex justify-center items-center"
          >
            Support Our Programs
          </Link>
          <Link
            href="/contact"
            className="bg-bpf-surface text-bpf-primary-container text-lg md:text-xl px-12 py-5 md:py-6 rounded-full font-black hover:scale-105 transition-transform flex justify-center items-center shadow-lg"
          >
            Become a Partner
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 mb-24">
      <div className="relative bg-bpf-primary-container rounded-[3rem] overflow-hidden py-20 px-12 text-center text-bpf-on-primary-container editorial-shadow">
        {/* Decorative shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-bpf-primary rounded-full translate-x-1/2 -translate-y-1/2 opacity-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 leaf-shape-tl-br bg-white translate-x-[-40%] translate-y-[40%] opacity-10" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold font-headline mb-6">
            Ready to <span className="italic">seed</span> a new future?
          </h2>
          <p className="text-lg mb-10 opacity-90 leading-relaxed">
            Whether you are an individual looking to donate, a brand seeking a
            partnership, or a community leader ready to grow—we want to hear
            from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-bpf-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all editorial-shadow">
              Donate Now
            </button>
            <button className="bg-bpf-primary text-bpf-on-primary px-10 py-4 rounded-full font-bold text-lg border-2 border-bpf-primary-fixed/20 hover:bg-bpf-primary-container transition-all">
              Partner With Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

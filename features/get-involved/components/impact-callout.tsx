export function ImpactCallout() {
  return (
    <section className="mx-8 mb-32">
      <div className="max-w-7xl mx-auto bg-bpf-primary py-24 px-8 rounded-full text-center relative overflow-hidden editorial-shadow">
        <div className="absolute inset-0 opacity-10">
          <img alt="Flowing forest rivers" className="w-full h-full object-cover" src="/images/childrenposeforaphoto.jpeg"/>
        </div>
        <div className="relative z-10">
          <h2 className="text-white text-4xl md:text-6xl font-extrabold mb-6 tracking-tight font-headline">
            Your involvement <span className="italic text-bpf-primary-fixed">seeds</span> a brighter future.
          </h2>
          <p className="text-bpf-on-primary-container text-xl max-w-2xl mx-auto opacity-90 font-body">
            The transformation starts with a single step. Join us in cultivating a world where every young person thrives.
          </p>
        </div>
      </div>
    </section>
  );
}

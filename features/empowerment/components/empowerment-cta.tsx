export function EmpowermentCta() {
  return (
    <section className="py-24 px-8">
      <div className="max-w-7xl mx-auto rounded-[3rem] bg-bpf-primary-container p-12 md:p-24 relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute inset-0 paper-overlay"></div>
        <div className="absolute -top-32 -right-32 w-96 h-96 organic-blob bg-white/10"></div>
        <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter mb-8 z-10 font-headline">
          Ready to Plant the Seeds of <br/><span className="text-bpf-secondary-fixed">Change?</span>
        </h2>
        <p className="text-white/80 max-w-2xl text-lg mb-12 z-10 leading-relaxed">
          Join our mission to empower 5,000 more young women by 2026. Every contribution provides a pathway to independence and leadership.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 z-10">
          <button className="bg-bpf-secondary text-white px-12 py-5 rounded-full font-bold text-lg hover:scale-95 transition-transform flex items-center justify-center gap-3">
            <span className="material-symbols-outlined">favorite</span>
            Sponsor a Student
          </button>
          <button className="bg-white text-bpf-primary px-12 py-5 rounded-full font-bold text-lg hover:scale-95 transition-transform flex items-center justify-center gap-3">
            <span className="material-symbols-outlined">group</span>
            Join the Mentorship Circle
          </button>
        </div>
      </div>
    </section>
  );
}

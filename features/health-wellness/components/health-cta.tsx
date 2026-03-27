export function HealthCta() {
  return (
    <section className="py-32 px-8 lg:px-24 relative overflow-hidden no-line-section bg-bpf-surface">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-[4rem] p-12 md:p-24 relative overflow-hidden shadow-2xl flex flex-col items-center text-center bg-bpf-primary">
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/10 blur-2xl"></div>
          <div className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] rounded-full bg-bpf-primary-container/20 blur-3xl"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-white text-5xl md:text-7xl font-headline font-extrabold tracking-tight mb-8">
              Ready to heal our <span className="italic text-bpf-primary-fixed">communities?</span>
            </h2>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-16 max-w-2xl mx-auto font-body">
              Your support enables us to expand our reach and bring vital health services to those who have been overlooked for too long.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center font-label">
              <button className="bg-white text-bpf-primary px-12 py-5 rounded-full font-bold text-lg hover:bg-bpf-primary-fixed transition-all shadow-xl hover:-translate-y-1 active:scale-95">
                Start a Partnership
              </button>
              <button className="bg-white/10 backdrop-blur-md border-2 border-white/20 text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all hover:-translate-y-1 active:scale-95">
                Sponsor a Program
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

export function GetInvolvedForm() {
  return (
    <section className="max-w-7xl mx-auto px-8 mb-40 relative">
      <div className="relative bg-bpf-primary-container/10 rounded-[4rem] md:rounded-[8rem] overflow-hidden editorial-shadow">
        {/* Decorative Organic Shape */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-bpf-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-bpf-secondary/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 p-12 md:p-24 grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="space-y-6">
              <span className="text-bpf-primary font-label tracking-widest uppercase font-bold text-sm">Next Steps</span>
              <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-bpf-on-surface font-headline">
                Ready to <span className="italic text-bpf-primary">Begin?</span>
              </h2>
              <p className="text-xl text-bpf-on-surface-variant leading-relaxed max-w-md font-body">
                Fill out this simple form, and our community curator will reach out within 48 hours to discuss how your story can align with our mission.
              </p>
            </div>
            <div className="space-y-6 pt-4 border-t border-bpf-primary/10 font-body">
              <div className="flex items-center gap-4 text-bpf-primary font-bold group hover:translate-x-2 transition-transform cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-bpf-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <span>hello@blessedpillars.org</span>
              </div>
              <div className="flex items-center gap-4 text-bpf-primary font-bold group hover:translate-x-2 transition-transform cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-bpf-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <span>Global Hub: Nairobi, Kenya</span>
              </div>
            </div>
          </div>
          <div className="bg-white/60 backdrop-blur-xl p-8 md:p-12 rounded-[3rem] editorial-shadow border border-white">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest font-bold text-bpf-on-surface-variant px-4">Full Name</label>
                <input className="w-full bg-white border-none rounded-full px-8 py-5 focus:ring-2 focus:ring-bpf-primary text-bpf-on-surface shadow-sm transition-all" placeholder="Jane Doe" type="text"/>
              </div>
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest font-bold text-bpf-on-surface-variant px-4">Email Address</label>
                <input className="w-full bg-white border-none rounded-full px-8 py-5 focus:ring-2 focus:ring-bpf-primary text-bpf-on-surface shadow-sm transition-all" placeholder="jane@example.com" type="email"/>
              </div>
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest font-bold text-bpf-on-surface-variant px-4">Involvement Pathway</label>
                <div className="relative">
                  <select className="w-full bg-white border-none rounded-full px-8 py-5 focus:ring-2 focus:ring-bpf-primary text-bpf-on-surface shadow-sm transition-all appearance-none">
                    <option>Volunteer Your Time</option>
                    <option>Become a Partner</option>
                    <option>Advocate for Change</option>
                    <option>Other / Inquiry</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-bpf-on-surface-variant">expand_more</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest font-bold text-bpf-on-surface-variant px-4">Your Intent</label>
                <textarea className="w-full bg-white border-none rounded-[2rem] px-8 py-5 focus:ring-2 focus:ring-bpf-primary text-bpf-on-surface shadow-sm transition-all" placeholder="Tell us a bit about why you want to join..." rows={4}></textarea>
              </div>
              <button className="w-full signature-gradient text-white py-6 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 active:translate-y-0 transition-all font-label" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

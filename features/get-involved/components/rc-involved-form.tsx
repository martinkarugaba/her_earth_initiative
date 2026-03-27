export function RcInvolvedForm() {
  return (
    <section className="py-32 px-8 md:px-16 bg-bpf-surface-container-low rounded-t-80">
      <div className="max-w-4xl mx-auto bg-bpf-surface-container-lowest p-12 md:p-20 rounded-40 shadow-sm">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-bpf-primary mb-4">Start a Conversation</h2>
          <p className="text-bpf-on-surface-variant">Tell us how you would like to be involved, and our team will reach out within 48 hours.</p>
        </div>
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-bpf-on-surface-variant uppercase tracking-wider">Full Name</label>
              <input className="w-full bg-bpf-surface-container-low border-none rounded-2xl p-4 focus:ring-2 focus:ring-bpf-secondary/40 transition-all" placeholder="Jane Doe" type="text" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-bpf-on-surface-variant uppercase tracking-wider">Email Address</label>
              <input className="w-full bg-bpf-surface-container-low border-none rounded-2xl p-4 focus:ring-2 focus:ring-bpf-secondary/40 transition-all" placeholder="jane@example.com" type="email" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-bpf-on-surface-variant uppercase tracking-wider">Interest Area</label>
            <select className="w-full bg-bpf-surface-container-low border-none rounded-2xl p-4 focus:ring-2 focus:ring-bpf-secondary/40 transition-all">
              <option>Volunteering (CBM)</option>
              <option>Corporate Partnership</option>
              <option>Advocacy Leadership</option>
              <option>Media & Storytelling</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-bpf-on-surface-variant uppercase tracking-wider">Message</label>
            <textarea className="w-full bg-bpf-surface-container-low border-none rounded-2xl p-4 focus:ring-2 focus:ring-bpf-secondary/40 transition-all" placeholder="How can we weave our stories together?" rows={4}></textarea>
          </div>
          <button className="w-full bg-bpf-primary text-bpf-on-primary py-5 rounded-full font-bold text-lg hover:scale-[0.98] active:scale-95 transition-transform shadow-xl" type="submit">
            Send Inquiry
          </button>
        </form>
      </div>
    </section>
  );
}
